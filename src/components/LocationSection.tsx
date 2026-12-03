/// <reference types="google.maps" />
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Copy,
  ExternalLink,
  Navigation,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  CENTER_INFO,
  QUICK_TRANSIT_ORIGINS,
  QuickTransitOrigin,
  TRANSIT_GUIDES,
} from '../data/centerData';

type TravelModeOption = 'TRANSIT' | 'WALKING' | 'DRIVING';

const TRAVEL_MODE_LABELS: { id: TravelModeOption; label: string }[] = [
  { id: 'TRANSIT', label: '대중교통' },
  { id: 'WALKING', label: '도보' },
  { id: 'DRIVING', label: '자동차' },
];

interface ResolvedPlace {
  name: string;
  address: string;
  location: google.maps.LatLngLiteral;
  viewport?: google.maps.LatLngBounds | null;
}

interface RouteSummary {
  originLabel: string;
  distanceText: string;
  durationText: string;
}

function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}

function formatDuration(millis: number): string {
  const mins = Math.max(1, Math.round(millis / 60000));
  if (mins < 60) return `약 ${mins}분`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `약 ${hours}시간 ${rem}분` : `약 ${hours}시간`;
}

interface MapWorkspaceProps {
  selectedOriginQuery: { label: string; query: string } | null;
  selectedCustomOrigin: ResolvedPlace | null;
  travelMode: TravelModeOption;
  onRouteComputed: (summary: RouteSummary | null) => void;
  onRouteError: (msg: string | null) => void;
  onResolvedCenter: (place: ResolvedPlace | null) => void;
}

function MapWorkspace({
  selectedOriginQuery,
  selectedCustomOrigin,
  travelMode,
  onRouteComputed,
  onRouteError,
  onResolvedCenter,
}: MapWorkspaceProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const status = useApiLoadingStatus();

  const [centerPlace, setCenterPlace] = useState<ResolvedPlace | null>(null);
  const [originPlace, setOriginPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
      onRouteError('지도를 불러오지 못했습니다. 아래 주소 복사 또는 Google 지도 열기를 이용해 주세요.');
    }
  }, [status, onRouteError]);

  useEffect(() => {
    if (!placesLib || !map || centerPlace) return;
    let cancelled = false;

    async function resolveCenter() {
      if (!placesLib || !map) return;
      try {
        const queries = [
          '구로푸른학교 지역아동센터',
          '서울특별시 구로구 구로중앙로26길 25',
        ];

        for (const textQuery of queries) {
          const { places } = await placesLib.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
            language: 'ko',
            region: 'KR',
            maxResultCount: 1,
          });

          if (cancelled) return;
          const match = places?.[0];
          if (match?.location) {
            const loc = {
              lat: match.location.lat(),
              lng: match.location.lng(),
            };
            const resolved: ResolvedPlace = {
              name: CENTER_INFO.fullName,
              address: match.formattedAddress || CENTER_INFO.address,
              location: loc,
              viewport: match.viewport ?? null,
            };
            setCenterPlace(resolved);
            onResolvedCenter(resolved);
            map.setCenter(loc);
            map.setZoom(16);
            setInfoOpen(true);
            return;
          }
        }
        onRouteError('센터 위치 좌표를 확인하지 못했습니다. 아래 주소 안내를 참고해 주세요.');
      } catch (err) {
        if (!cancelled) {
          console.error('Center location lookup failed:', err);
          onRouteError('위치 검색 서비스를 불러오지 못했습니다. 외부 지도 링크를 이용해 주세요.');
        }
      }
    }

    void resolveCenter();
    return () => {
      cancelled = true;
    };
  }, [placesLib, map, centerPlace, onResolvedCenter, onRouteError]);

  useEffect(() => {
    if (!selectedCustomOrigin) return;
    setOriginPlace(selectedCustomOrigin);
  }, [selectedCustomOrigin]);

  useEffect(() => {
    if (!selectedOriginQuery || !placesLib) return;
    let cancelled = false;

    async function resolveOriginByQuery() {
      if (!placesLib || !selectedOriginQuery) return;
      onRouteError(null);
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: selectedOriginQuery.query,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'ko',
          region: 'KR',
          maxResultCount: 1,
        });
        if (cancelled) return;
        const match = places?.[0];
        if (match?.location) {
          setOriginPlace({
            name: selectedOriginQuery.label,
            address: match.formattedAddress || selectedOriginQuery.label,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
          });
        } else {
          onRouteError('선택한 출발지 위치를 찾지 못했습니다.');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Origin lookup failed:', err);
          onRouteError('출발지 검색 중 오류가 발생했습니다.');
        }
      }
    }

    void resolveOriginByQuery();
    return () => {
      cancelled = true;
    };
  }, [selectedOriginQuery, placesLib, onRouteError]);

  useEffect(() => {
    polylinesRef.current.forEach((line) => line.setMap(null));
    polylinesRef.current = [];

    if (!selectedOriginQuery && !selectedCustomOrigin) {
      setOriginPlace(null);
      onRouteComputed(null);
      if (map && centerPlace) {
        map.panTo(centerPlace.location);
        map.setZoom(16);
      }
      return;
    }
  }, [selectedOriginQuery, selectedCustomOrigin, map, centerPlace, onRouteComputed]);

  useEffect(() => {
    if (!routesLib || !map || !centerPlace || !originPlace) return;
    let cancelled = false;

    polylinesRef.current.forEach((line) => line.setMap(null));
    polylinesRef.current = [];
    onRouteError(null);

    async function computePath() {
      if (!routesLib || !map || !centerPlace || !originPlace) return;
      try {
        const modeMap: Record<TravelModeOption, google.maps.TravelMode> = {
          TRANSIT: routesLib.TravelMode.TRANSIT,
          WALKING: routesLib.TravelMode.WALKING,
          DRIVING: routesLib.TravelMode.DRIVING,
        };

        const request: google.maps.routes.ComputeRoutesRequest = {
          origin: originPlace.location,
          destination: centerPlace.location,
          travelMode: modeMap[travelMode],
          language: 'ko',
          region: 'KR',
          fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'legs'],
        };

        const { routes } = await routesLib.Route.computeRoutes(request);
        if (cancelled) return;

        if (!routes || routes.length === 0) {
          onRouteComputed(null);
          onRouteError('선택한 이동 수단의 경로를 찾을 수 없습니다. 다른 이동 수단을 선택해 보세요.');
          return;
        }

        const primaryRoute = routes[0];
        const createdLines = primaryRoute.createPolylines();
        createdLines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#14532D',
            strokeOpacity: 0.9,
            strokeWeight: 5,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = createdLines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        }

        onRouteComputed({
          originLabel: originPlace.name,
          distanceText:
            typeof primaryRoute.distanceMeters === 'number'
              ? formatDistance(primaryRoute.distanceMeters)
              : '-',
          durationText:
            typeof primaryRoute.durationMillis === 'number'
              ? formatDuration(primaryRoute.durationMillis)
              : '-',
        });
      } catch (err) {
        if (!cancelled) {
          console.error('Route computation failed:', err);
          onRouteComputed(null);
          onRouteError('경로 안내를 계산하지 못했습니다. 하단 Google 지도 링크로 확인하실 수 있습니다.');
        }
      }
    }

    void computePath();

    return () => {
      cancelled = true;
      polylinesRef.current.forEach((line) => line.setMap(null));
      polylinesRef.current = [];
    };
  }, [routesLib, map, centerPlace, originPlace, travelMode, onRouteComputed, onRouteError]);

  return (
    <>
      {centerPlace && (
        <>
          <AdvancedMarker
            ref={markerRef}
            position={centerPlace.location}
            title={CENTER_INFO.fullName}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin background="#14532D" borderColor="#052E16" glyphColor="#FFFFFF" scale={1.15} />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-stone-900">
                <p className="font-serif font-bold text-sm">{CENTER_INFO.fullName}</p>
                <p className="mt-1 text-xs text-stone-600 leading-snug">
                  {CENTER_INFO.address}
                </p>
                <p className="mt-1 text-xs text-stone-500 tabular-nums">
                  전화 {CENTER_INFO.phone}
                </p>
              </div>
            </InfoWindow>
          )}
        </>
      )}

      {originPlace && (
        <AdvancedMarker position={originPlace.location} title={originPlace.name}>
          <Pin background="#0F766E" borderColor="#134E4A" glyphColor="#FFFFFF" scale={0.95} />
        </AdvancedMarker>
      )}
    </>
  );
}

interface OriginSearchBoxProps {
  onSelectOrigin: (place: ResolvedPlace) => void;
  onSearchTextSubmit: (query: string) => void;
}

function OriginSearchBox({ onSelectOrigin, onSearchTextSubmit }: OriginSearchBoxProps) {
  const placesLib = useMapsLibrary('places');
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);

  useEffect(() => {
    if (!placesLib || !inputValue.trim()) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
        }
        const res = await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: inputValue.trim(),
          sessionToken: sessionTokenRef.current,
          language: 'ko',
          region: 'KR',
        });
        if (!cancelled) {
          setSuggestions(res.suggestions.slice(0, 5));
        }
      } catch {
        if (!cancelled) setSuggestions([]);
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [placesLib, inputValue]);

  const handlePickSuggestion = async (
    suggestion: google.maps.places.AutocompleteSuggestion
  ) => {
    if (!suggestion.placePrediction) return;
    try {
      const place = suggestion.placePrediction.toPlace();
      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location'],
      });
      if (place.location) {
        onSelectOrigin({
          name: place.displayName || suggestion.placePrediction.text.text,
          address: place.formattedAddress || suggestion.placePrediction.text.text,
          location: {
            lat: place.location.lat(),
            lng: place.location.lng(),
          },
        });
        setInputValue(place.displayName || suggestion.placePrediction.text.text);
      }
    } finally {
      sessionTokenRef.current = null;
      setSuggestions([]);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setSuggestions([]);
    onSearchTextSubmit(inputValue.trim());
  };

  return (
    <form onSubmit={handleFormSubmit} className="relative">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="출발지 검색 (예: 구로구청, 영등포역)"
            aria-label="출발지 주소 또는 역명 입력"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-md focus:outline-2 focus:outline-[#14532D]"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          길찾기
        </button>
      </div>

      {suggestions.length > 0 && (
        <ul className="absolute z-20 left-0 right-0 mt-1 bg-white border border-stone-200 rounded-md shadow-lg divide-y divide-stone-100 max-h-52 overflow-auto">
          {suggestions.map((item, idx) => (
            <li key={idx}>
              <button
                type="button"
                onClick={() => void handlePickSuggestion(item)}
                className="w-full text-left px-3.5 py-2.5 text-sm text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                {item.placePrediction?.text.text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export function LocationSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [copied, setCopied] = useState(false);
  const [activeStation, setActiveStation] = useState<QuickTransitOrigin | null>(null);
  const [selectedOriginQuery, setSelectedOriginQuery] = useState<{
    label: string;
    query: string;
  } | null>(null);
  const [selectedCustomOrigin, setSelectedCustomOrigin] = useState<ResolvedPlace | null>(null);
  const [travelMode, setTravelMode] = useState<TravelModeOption>('TRANSIT');
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [resolvedCenter, setResolvedCenter] = useState<ResolvedPlace | null>(null);

  const handleCopyAddress = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CENTER_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  const handleSelectStation = (station: QuickTransitOrigin) => {
    setActiveStation(station);
    setSelectedCustomOrigin(null);
    setSelectedOriginQuery({ label: station.label, query: station.searchQuery });
  };

  const handleResetRoute = () => {
    setActiveStation(null);
    setSelectedOriginQuery(null);
    setSelectedCustomOrigin(null);
    setRouteSummary(null);
    setRouteError(null);
  };

  const googleMapsExternalUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    resolvedCenter?.address || CENTER_INFO.address
  )}`;

  return (
    <section id="location" className="py-16 sm:py-20 bg-[#FBF9F5] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              오시는 길 안내 · 서울특별시 구로구 구로5동
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              구로푸른학교 지역아동센터 찾아오시는 길
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              {CENTER_INFO.address} · {CENTER_INFO.roadAddressNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyAddress()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                  <span>주소가 복사되었습니다</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-stone-500" aria-hidden="true" />
                  <span>주소 복사</span>
                </>
              )}
            </button>

            <a
              href={googleMapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Google 지도 길찾기</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>

        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            language="ko"
            region="KR"
            libraries={['places', 'marker', 'routes']}
          >
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <div className="w-full h-[420px] lg:h-[480px] rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE4]">
                  <GoogleMap
                    defaultCenter={{ lat: 37.5665, lng: 126.978 }}
                    defaultZoom={12}
                    mapId="DEMO_MAP_ID"
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <MapWorkspace
                      selectedOriginQuery={selectedOriginQuery}
                      selectedCustomOrigin={selectedCustomOrigin}
                      travelMode={travelMode}
                      onRouteComputed={setRouteSummary}
                      onRouteError={setRouteError}
                      onResolvedCenter={setResolvedCenter}
                    />
                  </GoogleMap>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="p-5 rounded-lg bg-white border border-stone-200 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-stone-900">
                      출발지별 경로 미리보기
                    </h3>
                    {(routeSummary || selectedOriginQuery || selectedCustomOrigin) && (
                      <button
                        type="button"
                        onClick={handleResetRoute}
                        className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>초기화</span>
                      </button>
                    )}
                  </div>

                  <OriginSearchBox
                    onSelectOrigin={(place) => {
                      setActiveStation(null);
                      setSelectedOriginQuery(null);
                      setSelectedCustomOrigin(place);
                    }}
                    onSearchTextSubmit={(query) => {
                      setActiveStation(null);
                      setSelectedCustomOrigin(null);
                      setSelectedOriginQuery({ label: query, query });
                    }}
                  />

                  <div>
                    <p className="text-xs text-stone-500 mb-2">인근 지하철역에서 출발</p>
                    <div className="grid grid-cols-2 gap-2">
                      {QUICK_TRANSIT_ORIGINS.map((station) => {
                        const isSelected = activeStation?.id === station.id;
                        return (
                          <button
                            key={station.id}
                            type="button"
                            onClick={() => handleSelectStation(station)}
                            className={`px-3 py-2 text-xs font-medium rounded-md border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                              isSelected
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FBF9F5] text-stone-700 border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            {station.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-stone-500 mb-2">이동 수단</p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-md border border-stone-200">
                      {TRAVEL_MODE_LABELS.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setTravelMode(mode.id)}
                          className={`py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                            travelMode === mode.id
                              ? 'bg-white text-stone-900 shadow-xs'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {routeSummary && (
                    <div className="pt-4 border-t border-stone-200 space-y-1">
                      <p className="text-xs text-stone-500">
                        {routeSummary.originLabel} → {CENTER_INFO.shortName}
                      </p>
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-xl font-bold text-[#14532D] tabular-nums">
                          {routeSummary.durationText}
                        </span>
                        <span className="text-sm text-stone-600 tabular-nums">
                          거리 {routeSummary.distanceText}
                        </span>
                      </div>
                    </div>
                  )}

                  {routeError && (
                    <p role="status" className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-md p-3 leading-relaxed">
                      {routeError}
                    </p>
                  )}
                </div>

                <div className="p-5 rounded-lg bg-white border border-stone-200 space-y-2 text-sm">
                  <p className="text-xs font-medium text-stone-500">방문 전 전화 안내</p>
                  <p className="text-stone-800 tabular-nums">
                    전화:{' '}
                    <a
                      href={`tel:${CENTER_INFO.phone}`}
                      className="font-semibold hover:text-[#14532D]"
                    >
                      {CENTER_INFO.phone}
                    </a>{' '}
                    · 팩스: {CENTER_INFO.fax}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    방문 상담을 원하시는 경우 미리 연락해 주시면 더욱 편안하게 안내해 드립니다.
                  </p>
                </div>
              </div>
            </div>
          </APIProvider>
        ) : (
          <div className="mt-8 p-8 rounded-lg bg-white border border-stone-200 text-center space-y-3">
            <p className="font-serif text-lg font-bold text-stone-900">{CENTER_INFO.fullName}</p>
            <p className="text-sm text-stone-600">{CENTER_INFO.address}</p>
            <a
              href={googleMapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#14532D] rounded-md"
            >
              <span>Google 지도에서 위치 보기</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRANSIT_GUIDES.map((guide) => (
            <div
              key={guide.mode}
              className="p-6 rounded-lg bg-white border border-stone-200"
            >
              <h3 className="text-base font-semibold text-stone-900 pb-3 mb-3 border-b border-stone-200">
                {guide.mode}
              </h3>
              <ul className="space-y-2 text-sm text-stone-600 leading-relaxed">
                {guide.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#14532D] font-bold">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
