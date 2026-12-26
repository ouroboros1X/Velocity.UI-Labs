"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import {
  Bookmark,
  BookOpen,
  Box,
  Check,
  Code2,
  Copy,
  Eye,
  SlidersHorizontal,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react"
import "../brand.css"
import "./gallery.css"
import {
  type VelocityWidgetSurface,
  // 1. Productivity (10)
  DayAgendaCompact,
  UpNextCard,
  ScheduleBoard,
  MultiDayTimeline,
  PomodoroFocus,
  TaskChecklist,
  HabitStreakMatrix,
  QuickNotePad,
  MeetingCountdown,
  DailyGoalsRings,
  // 2. Clocks (8)
  AnalogStopwatch,
  ScrollWheelTimePicker,
  MinimalAnalogClock,
  ClassicAnalogClock,
  WorldClockStrip,
  FlipDigitalClock,
  IntervalTimer,
  EventCountdownTile,
  // 3. Calendars (7)
  MinimalDateTile,
  MiniMonthCalendar,
  SplitDateCalendar,
  WeekStripAgenda,
  PriceAvailabilityCalendar,
  DateRangePickerWidget,
  YearProgressTile,
  // 4. Analytics (8)
  DualLineTrafficCard,
  TrafficSourcePie,
  SiteMetricsSparkline,
  RealtimeVisitorsCounter,
  ConversionFunnelWidget,
  RevenueMrrTile,
  ServerUptimeBars,
  StorageQuotaBar,
  // 5. Developer (7)
  DeploymentStatusCard,
  GithubContributionMini,
  CiPipelineStatus,
  ApiLatencyMonitor,
  NpmDownloadsTile,
  PullRequestQueue,
  EnvStatusSwitcher,
  // 6. Finance (7)
  StockTickerCard,
  PortfolioWatchlist,
  MonthlyBudgetDonut,
  QuickCurrencyConverter,
  InvoiceSummaryTile,
  SubscriptionRenewalCard,
  OrderTrackerMini,
  // 7. Weather (5)
  CurrentWeatherTile,
  HourlyWeatherStrip,
  FiveDayForecast,
  AirQualityIndex,
  SunArcTracker,
  // 8. Media (5)
  NowPlayingCompact,
  AudioVisualizerTile,
  PodcastPlayerCard,
  VolumeEqControl,
  PlaylistQueueWidget,
  // 9. Wellness (5)
  StepCounterRing,
  SleepStagesBar,
  WaterIntakeTracker,
  HeartRatePulse,
  BreathingPacer,
  // 10. Social (4)
  TeamPresenceCard,
  NotificationsDigest,
  QuickPollWidget,
  ProfileStatsTile,
  // 11. AI & System Telemetry (4)
  AiTokenUsage,
  QuickAiPromptTile,
  SystemResourcesGauges,
  BatteryDevicesTile,
  // 12. Smart Home & IoT Controls (6)
  ThermostatDial,
  SmartLightDimmer,
  HomeSecurityTile,
  EnergyConsumptionCard,
  RoomClimateGrid,
  SmartPlugScenes,
  // 13. Travel, Flight & Maps (6)
  FlightBoardingTile,
  CommuteEtaCard,
  TripCountdownBanner,
  CurrencyTravelWallet,
  HotelCheckinCard,
  DistanceCompassTile,
  // 14. Design, Color & Creator Tools (6)
  ColorPaletteWidget,
  ContrastCheckerTile,
  TypographyScaleCard,
  CssShadowLab,
  AspectRatioCalc,
  CreatorRevenueCard,
  // 15. Sports, Gaming & Esports (6)
  LiveMatchScoreboard,
  EsportsSeriesTracker,
  PlayerKdStats,
  ServerPingGrid,
  XpLevelProgress,
  TournamentBracketMini,
  // 16. SaaS Operations & Support (6)
  SupportTicketQueue,
  NpsScoreGauge,
  FeatureFlagToggles,
  WebhookDeliveryLog,
  ActiveSessionsMap,
  ChangelogReleaseTile,
  // 17. E-Commerce & Storefront (7)
  FlashSaleCountdown,
  CartSummaryMini,
  ProductRatingBreakdown,
  InventoryStockAlert,
  LiveOrdersTicker,
  ReturnRateGauge,
  CouponRedemptionCard,
  // 18. Study, Learning & Academic (6)
  FlashcardFlipTile,
  ExamCountdownCard,
  CourseProgressTracker,
  StudyStreakFlame,
  ReadingTimeTracker,
  GpaGradeCalculator,
  // 19. Cybersecurity, Auth & Privacy (6)
  Totp2faCodeTile,
  PasswordStrengthLab,
  VpnTunnelSwitch,
  ActiveApiKeysCard,
  ThreatShieldCounter,
  SessionAuditLog,
  // 20. Database, Cloud & DevOps (7)
  DbQueryLatencyCard,
  RedisCacheHitRing,
  DockerContainersTile,
  CloudSpendMeter,
  CronJobScheduler,
  EdgeRegionStatus,
  LogStreamMini,
  // 21. Content, Writing & Publishing (6)
  WordCountGoalRing,
  NewsletterGrowthCard,
  SocialPostScheduler,
  MarkdownLivePreview,
  SeoHealthScore,
  BookmarkVaultTile,
  // 22. Mobility, EV & Automotive (6)
  EvBatteryRangeCard,
  TirePressureGrid,
  TripOdometerTile,
  VehicleClimateRemote,
  ChargingCostSummary,
  SpeedometerArcGauge,
  // 23. Food, Coffee & Lifestyle (6)
  CaffeineIntakeTracker,
  MacroNutritionRings,
  PourOverBrewTimer,
  MoodJournalCheckin,
  PlantWateringReminder,
  FastingWindowRing,
  // 24. Utilities, Calculators & Mini Apps (6)
  MiniCalculatorTile,
  UnitConverterMini,
  DiceCoinRandomizer,
  QrCodeGeneratorTile,
  WhiteNoiseMixer,
  KeyboardShortcutDeck,
} from "@/components/velocity/widgets"
import {
  // 25. 3D Globes, Maps & Spatial Telemetry (6)
  Interactive3DGlobe,
  ThreeDServerRackTower,
  ThreeDEdgeLatencyRadar,
  ThreeDFlightPathGlobe,
  ThreeDTerrainElevationTile,
  ThreeDCompassGyroSphere,
  // 26. 3D Analytics, Charts & Finance (6)
  ThreeDBarChartBento,
  ThreeDDonutAllocation,
  ThreeDCryptoCoinVault,
  ThreeDCreditCardTilt,
  ThreeDWaveRevenueRibbon,
  ThreeDPortfolioCubes,
  // 27. 3D Clocks, Weather & Ambient Objects (6)
  ThreeDGlassAnalogClock,
  ThreeDWeatherSunCloud,
  ThreeDHourglassTimer,
  ThreeDLunarPhaseOrb,
  ThreeDSolarSystemMini,
  ThreeDFloatingCalendarBlock,
  // 28. 3D AI, Audio & Interactive Orbs (6)
  ThreeDAiVoiceOrb,
  ThreeDAudioSpectrumRing,
  ThreeDNeuralNodeCluster,
  ThreeDVinylRecordPlayer,
  ThreeDLiquidMetalBlob,
  ThreeDHologramAssistantBadge,
  // 29. 3D Hardware, Gaming & Micro-Toys (6)
  ThreeDMechanicalKeycap,
  ThreeDPhysicsDiceRoller,
  ThreeDRubiksMiniCube,
  ThreeDBatteryCapsule,
  ThreeDCpuChipDie,
  ThreeDJoystickController,
  // 30. 3D Product, E-Commerce & Packaging (6)
  ThreeDSneakerTurntable,
  ThreeDProductBoxUnbox,
  ThreeDPerfumeGlassBottle,
  ThreeDSmartwatchShowcase,
  ThreeDGiftCardPrism,
  ThreeDBadgePassLanyard,
  // 31. 3D Science, Space & Biotech (6)
  ThreeDDnaDoubleHelix,
  ThreeDAtomOrbitalModel,
  ThreeDBlackHoleAccretion,
  ThreeDSatelliteOrbitTracker,
  ThreeDMoleculeViewer,
  ThreeDHeartPulseMesh,
  // 32. 3D Architecture, Smart Home & Spatial UI (6)
  ThreeDIsometricRoomCutaway,
  ThreeDFloorplanHeatmap,
  ThreeDSolarRoofPanel,
  ThreeDSmartThermostatPuck,
  ThreeDWindTurbineTile,
  ThreeDEvChargingPillar,
  // 33. 3D Developer, Code & Cryptography (6)
  ThreeDGitBranchTree,
  ThreeDEncryptionPadlock,
  ThreeDDatabaseCylinderStack,
  ThreeDApiPacketPipeline,
  ThreeDDockerContainerCubes,
  ThreeDTerminalHologramCube,
  // 34. 3D Creative, Shaders & Playful Micro-Toys (6)
  ThreeDKineticNewtonCradle,
  ThreeDKaleidoscopeCrystal,
  ThreeDMagneticPinBoard,
  ThreeDOrigamiPaperPlane,
  ThreeDFidgetSpinnerBearing,
  ThreeDLavaLampCapsule,
} from "@/components/velocity/widgets/3d"
import { cn } from "@/lib/utils"

interface WidgetEntry {
  slug: string
  name: string
  catDir: string
  category: string
  span: "sm" | "md" | "lg"
  is3d?: boolean
  render: (surface: VelocityWidgetSurface) => React.ReactNode
}

const CATEGORIES = [
  "Productivity & Scheduling",
  "Clocks, Timers & Time Pickers",
  "Calendars & Date Pickers",
  "Analytics, Traffic & Charts",
  "Developer, Git & Deployment",
  "Finance, Crypto & Commerce",
  "Weather & Environment",
  "Media, Audio & Music",
  "Health, Fitness & Wellness",
  "Social, Team & Communication",
  "AI & System Telemetry",
  "Smart Home & IoT Controls",
  "Travel, Flight & Maps",
  "Design, Color & Creator Tools",
  "Sports, Gaming & Esports",
  "SaaS Operations & Support",
  "E-Commerce & Storefront",
  "Study, Learning & Academic",
  "Cybersecurity, Auth & Privacy",
  "Database, Cloud & DevOps",
  "Content, Writing & Publishing",
  "Mobility, EV & Automotive",
  "Food, Coffee & Lifestyle",
  "Utilities, Calculators & Mini Apps",
  "3D Globes, Maps & Spatial Telemetry",
  "3D Analytics, Charts & Finance",
  "3D Clocks, Weather & Ambient Objects",
  "3D AI, Audio & Interactive Orbs",
  "3D Hardware, Gaming & Micro-Toys",
  "3D Product, E-Commerce & Packaging",
  "3D Science, Space & Biotech",
  "3D Architecture, Smart Home & Spatial UI",
  "3D Developer, Code & Cryptography",
  "3D Creative, Shaders & Playful Micro-Toys",
] as const

const WIDGETS: WidgetEntry[] = [
  // 1. Productivity & Scheduling (10)
  { slug: "day-agenda-compact", name: "Day Agenda Compact", catDir: "productivity", category: "Productivity & Scheduling", span: "sm", render: (s) => <DayAgendaCompact surface={s} /> },
  { slug: "up-next-card", name: "Up Next Card", catDir: "productivity", category: "Productivity & Scheduling", span: "sm", render: (s) => <UpNextCard surface={s} /> },
  { slug: "schedule-board", name: "Schedule Board", catDir: "productivity", category: "Productivity & Scheduling", span: "lg", render: (s) => <ScheduleBoard surface={s} /> },
  { slug: "multi-day-timeline", name: "Multi Day Timeline", catDir: "productivity", category: "Productivity & Scheduling", span: "lg", render: (s) => <MultiDayTimeline surface={s} /> },
  { slug: "pomodoro-focus", name: "Pomodoro Focus", catDir: "productivity", category: "Productivity & Scheduling", span: "md", render: (s) => <PomodoroFocus surface={s} /> },
  { slug: "task-checklist", name: "Task Checklist", catDir: "productivity", category: "Productivity & Scheduling", span: "md", render: (s) => <TaskChecklist surface={s} /> },
  { slug: "habit-streak-matrix", name: "Habit Streak Matrix", catDir: "productivity", category: "Productivity & Scheduling", span: "md", render: (s) => <HabitStreakMatrix surface={s} /> },
  { slug: "quick-note-pad", name: "Quick Note Pad", catDir: "productivity", category: "Productivity & Scheduling", span: "sm", render: (s) => <QuickNotePad surface={s} /> },
  { slug: "meeting-countdown", name: "Meeting Countdown", catDir: "productivity", category: "Productivity & Scheduling", span: "md", render: (s) => <MeetingCountdown surface={s} /> },
  { slug: "daily-goals-rings", name: "Daily Goals Rings", catDir: "productivity", category: "Productivity & Scheduling", span: "sm", render: (s) => <DailyGoalsRings surface={s} /> },

  // 2. Clocks, Timers & Time Pickers (8)
  { slug: "analog-stopwatch", name: "Analog Stopwatch", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <AnalogStopwatch surface={s} /> },
  { slug: "scroll-wheel-time-picker", name: "Scroll Wheel Time Picker", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <ScrollWheelTimePicker surface={s} /> },
  { slug: "minimal-analog-clock", name: "Minimal Analog Clock", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <MinimalAnalogClock surface={s} /> },
  { slug: "classic-analog-clock", name: "Classic Analog Clock", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <ClassicAnalogClock surface={s} /> },
  { slug: "world-clock-strip", name: "World Clock Strip", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <WorldClockStrip surface={s} /> },
  { slug: "flip-digital-clock", name: "Flip Digital Clock", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <FlipDigitalClock surface={s} /> },
  { slug: "interval-timer", name: "Interval Timer", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <IntervalTimer surface={s} /> },
  { slug: "event-countdown-tile", name: "Event Countdown Tile", catDir: "clocks", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <EventCountdownTile surface={s} /> },

  // 3. Calendars & Date Pickers (7)
  { slug: "minimal-date-tile", name: "Minimal Date Tile", catDir: "calendars", category: "Calendars & Date Pickers", span: "sm", render: (s) => <MinimalDateTile surface={s} /> },
  { slug: "mini-month-calendar", name: "Mini Month Calendar", catDir: "calendars", category: "Calendars & Date Pickers", span: "sm", render: (s) => <MiniMonthCalendar surface={s} /> },
  { slug: "split-date-calendar", name: "Split Date Calendar", catDir: "calendars", category: "Calendars & Date Pickers", span: "md", render: (s) => <SplitDateCalendar surface={s} /> },
  { slug: "week-strip-agenda", name: "Week Strip Agenda", catDir: "calendars", category: "Calendars & Date Pickers", span: "md", render: (s) => <WeekStripAgenda surface={s} /> },
  { slug: "price-availability-calendar", name: "Price Availability Calendar", catDir: "calendars", category: "Calendars & Date Pickers", span: "lg", render: (s) => <PriceAvailabilityCalendar surface={s} /> },
  { slug: "date-range-picker-widget", name: "Date Range Picker Widget", catDir: "calendars", category: "Calendars & Date Pickers", span: "lg", render: (s) => <DateRangePickerWidget surface={s} /> },
  { slug: "year-progress-tile", name: "Year Progress Tile", catDir: "calendars", category: "Calendars & Date Pickers", span: "sm", render: (s) => <YearProgressTile surface={s} /> },

  // 4. Analytics, Traffic & Charts (8)
  { slug: "dual-line-traffic-card", name: "Dual Line Traffic Card", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "sm", render: (s) => <DualLineTrafficCard surface={s} /> },
  { slug: "traffic-source-pie", name: "Traffic Source Pie", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "lg", render: (s) => <TrafficSourcePie surface={s} /> },
  { slug: "site-metrics-sparkline", name: "Site Metrics Sparkline", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "lg", render: (s) => <SiteMetricsSparkline surface={s} /> },
  { slug: "realtime-visitors-counter", name: "Realtime Visitors Counter", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "sm", render: (s) => <RealtimeVisitorsCounter surface={s} /> },
  { slug: "conversion-funnel-widget", name: "Conversion Funnel Widget", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "md", render: (s) => <ConversionFunnelWidget surface={s} /> },
  { slug: "revenue-mrr-tile", name: "Revenue MRR Tile", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "md", render: (s) => <RevenueMrrTile surface={s} /> },
  { slug: "server-uptime-bars", name: "Server Uptime Bars", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "md", render: (s) => <ServerUptimeBars surface={s} /> },
  { slug: "storage-quota-bar", name: "Storage Quota Bar", catDir: "analytics", category: "Analytics, Traffic & Charts", span: "md", render: (s) => <StorageQuotaBar surface={s} /> },

  // 5. Developer, Git & Deployment (7)
  { slug: "deployment-status-card", name: "Deployment Status Card", catDir: "developer", category: "Developer, Git & Deployment", span: "md", render: (s) => <DeploymentStatusCard surface={s} /> },
  { slug: "github-contribution-mini", name: "GitHub Contribution Mini", catDir: "developer", category: "Developer, Git & Deployment", span: "md", render: (s) => <GithubContributionMini surface={s} /> },
  { slug: "ci-pipeline-status", name: "CI Pipeline Status", catDir: "developer", category: "Developer, Git & Deployment", span: "md", render: (s) => <CiPipelineStatus surface={s} /> },
  { slug: "api-latency-monitor", name: "API Latency Monitor", catDir: "developer", category: "Developer, Git & Deployment", span: "sm", render: (s) => <ApiLatencyMonitor surface={s} /> },
  { slug: "npm-downloads-tile", name: "NPM Downloads Tile", catDir: "developer", category: "Developer, Git & Deployment", span: "sm", render: (s) => <NpmDownloadsTile surface={s} /> },
  { slug: "pull-request-queue", name: "Pull Request Queue", catDir: "developer", category: "Developer, Git & Deployment", span: "lg", render: (s) => <PullRequestQueue surface={s} /> },
  { slug: "env-status-switcher", name: "Env Status Switcher", catDir: "developer", category: "Developer, Git & Deployment", span: "sm", render: (s) => <EnvStatusSwitcher surface={s} /> },

  // 6. Finance, Crypto & Commerce (7)
  { slug: "stock-ticker-card", name: "Stock Ticker Card", catDir: "finance", category: "Finance, Crypto & Commerce", span: "sm", render: (s) => <StockTickerCard surface={s} /> },
  { slug: "portfolio-watchlist", name: "Portfolio Watchlist", catDir: "finance", category: "Finance, Crypto & Commerce", span: "lg", render: (s) => <PortfolioWatchlist surface={s} /> },
  { slug: "monthly-budget-donut", name: "Monthly Budget Donut", catDir: "finance", category: "Finance, Crypto & Commerce", span: "md", render: (s) => <MonthlyBudgetDonut surface={s} /> },
  { slug: "quick-currency-converter", name: "Quick Currency Converter", catDir: "finance", category: "Finance, Crypto & Commerce", span: "md", render: (s) => <QuickCurrencyConverter surface={s} /> },
  { slug: "invoice-summary-tile", name: "Invoice Summary Tile", catDir: "finance", category: "Finance, Crypto & Commerce", span: "sm", render: (s) => <InvoiceSummaryTile surface={s} /> },
  { slug: "subscription-renewal-card", name: "Subscription Renewal Card", catDir: "finance", category: "Finance, Crypto & Commerce", span: "md", render: (s) => <SubscriptionRenewalCard surface={s} /> },
  { slug: "order-tracker-mini", name: "Order Tracker Mini", catDir: "finance", category: "Finance, Crypto & Commerce", span: "md", render: (s) => <OrderTrackerMini surface={s} /> },

  // 7. Weather & Environment (5)
  { slug: "current-weather-tile", name: "Current Weather Tile", catDir: "weather", category: "Weather & Environment", span: "sm", render: (s) => <CurrentWeatherTile surface={s} /> },
  { slug: "hourly-weather-strip", name: "Hourly Weather Strip", catDir: "weather", category: "Weather & Environment", span: "md", render: (s) => <HourlyWeatherStrip surface={s} /> },
  { slug: "five-day-forecast", name: "Five Day Forecast", catDir: "weather", category: "Weather & Environment", span: "lg", render: (s) => <FiveDayForecast surface={s} /> },
  { slug: "air-quality-index", name: "Air Quality Index", catDir: "weather", category: "Weather & Environment", span: "sm", render: (s) => <AirQualityIndex surface={s} /> },
  { slug: "sun-arc-tracker", name: "Sun Arc Tracker", catDir: "weather", category: "Weather & Environment", span: "md", render: (s) => <SunArcTracker surface={s} /> },

  // 8. Media, Audio & Music (5)
  { slug: "now-playing-compact", name: "Now Playing Compact", catDir: "media", category: "Media, Audio & Music", span: "md", render: (s) => <NowPlayingCompact surface={s} /> },
  { slug: "audio-visualizer-tile", name: "Audio Visualizer Tile", catDir: "media", category: "Media, Audio & Music", span: "sm", render: (s) => <AudioVisualizerTile surface={s} /> },
  { slug: "podcast-player-card", name: "Podcast Player Card", catDir: "media", category: "Media, Audio & Music", span: "md", render: (s) => <PodcastPlayerCard surface={s} /> },
  { slug: "volume-eq-control", name: "Volume EQ Control", catDir: "media", category: "Media, Audio & Music", span: "sm", render: (s) => <VolumeEqControl surface={s} /> },
  { slug: "playlist-queue-widget", name: "Playlist Queue Widget", catDir: "media", category: "Media, Audio & Music", span: "lg", render: (s) => <PlaylistQueueWidget surface={s} /> },

  // 9. Health, Fitness & Wellness (5)
  { slug: "step-counter-ring", name: "Step Counter Ring", catDir: "wellness", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <StepCounterRing surface={s} /> },
  { slug: "sleep-stages-bar", name: "Sleep Stages Bar", catDir: "wellness", category: "Health, Fitness & Wellness", span: "md", render: (s) => <SleepStagesBar surface={s} /> },
  { slug: "water-intake-tracker", name: "Water Intake Tracker", catDir: "wellness", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <WaterIntakeTracker surface={s} /> },
  { slug: "heart-rate-pulse", name: "Heart Rate Pulse", catDir: "wellness", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <HeartRatePulse surface={s} /> },
  { slug: "breathing-pacer", name: "Breathing Pacer", catDir: "wellness", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <BreathingPacer surface={s} /> },

  // 10. Social, Team & Communication (4)
  { slug: "team-presence-card", name: "Team Presence Card", catDir: "social", category: "Social, Team & Communication", span: "md", render: (s) => <TeamPresenceCard surface={s} /> },
  { slug: "notifications-digest", name: "Notifications Digest", catDir: "social", category: "Social, Team & Communication", span: "lg", render: (s) => <NotificationsDigest surface={s} /> },
  { slug: "quick-poll-widget", name: "Quick Poll Widget", catDir: "social", category: "Social, Team & Communication", span: "md", render: (s) => <QuickPollWidget surface={s} /> },
  { slug: "profile-stats-tile", name: "Profile Stats Tile", catDir: "social", category: "Social, Team & Communication", span: "sm", render: (s) => <ProfileStatsTile surface={s} /> },

  // 11. AI & System Telemetry (4)
  { slug: "ai-token-usage", name: "AI Token Usage", catDir: "ai-telemetry", category: "AI & System Telemetry", span: "md", render: (s) => <AiTokenUsage surface={s} /> },
  { slug: "quick-ai-prompt-tile", name: "Quick AI Prompt Tile", catDir: "ai-telemetry", category: "AI & System Telemetry", span: "md", render: (s) => <QuickAiPromptTile surface={s} /> },
  { slug: "system-resources-gauges", name: "System Resources Gauges", catDir: "ai-telemetry", category: "AI & System Telemetry", span: "md", render: (s) => <SystemResourcesGauges surface={s} /> },
  { slug: "battery-devices-tile", name: "Battery Devices Tile", catDir: "ai-telemetry", category: "AI & System Telemetry", span: "sm", render: (s) => <BatteryDevicesTile surface={s} /> },

  // 12. Smart Home & IoT Controls (6)
  { slug: "thermostat-dial", name: "Thermostat Dial", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "sm", render: (s) => <ThermostatDial surface={s} /> },
  { slug: "smart-light-dimmer", name: "Smart Light Dimmer", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "sm", render: (s) => <SmartLightDimmer surface={s} /> },
  { slug: "home-security-tile", name: "Home Security Tile", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "md", render: (s) => <HomeSecurityTile surface={s} /> },
  { slug: "energy-consumption-card", name: "Energy Consumption Card", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "md", render: (s) => <EnergyConsumptionCard surface={s} /> },
  { slug: "room-climate-grid", name: "Room Climate Grid", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "lg", render: (s) => <RoomClimateGrid surface={s} /> },
  { slug: "smart-plug-scenes", name: "Smart Plug Scenes", catDir: "smart-home", category: "Smart Home & IoT Controls", span: "sm", render: (s) => <SmartPlugScenes surface={s} /> },

  // 13. Travel, Flight & Maps (6)
  { slug: "flight-boarding-tile", name: "Flight Boarding Tile", catDir: "travel", category: "Travel, Flight & Maps", span: "md", render: (s) => <FlightBoardingTile surface={s} /> },
  { slug: "commute-eta-card", name: "Commute ETA Card", catDir: "travel", category: "Travel, Flight & Maps", span: "sm", render: (s) => <CommuteEtaCard surface={s} /> },
  { slug: "trip-countdown-banner", name: "Trip Countdown Banner", catDir: "travel", category: "Travel, Flight & Maps", span: "md", render: (s) => <TripCountdownBanner surface={s} /> },
  { slug: "currency-travel-wallet", name: "Currency Travel Wallet", catDir: "travel", category: "Travel, Flight & Maps", span: "sm", render: (s) => <CurrencyTravelWallet surface={s} /> },
  { slug: "hotel-checkin-card", name: "Hotel Checkin Card", catDir: "travel", category: "Travel, Flight & Maps", span: "md", render: (s) => <HotelCheckinCard surface={s} /> },
  { slug: "distance-compass-tile", name: "Distance Compass Tile", catDir: "travel", category: "Travel, Flight & Maps", span: "sm", render: (s) => <DistanceCompassTile surface={s} /> },

  // 14. Design, Color & Creator Tools (6)
  { slug: "color-palette-widget", name: "Color Palette Widget", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "md", render: (s) => <ColorPaletteWidget surface={s} /> },
  { slug: "contrast-checker-tile", name: "Contrast Checker Tile", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "sm", render: (s) => <ContrastCheckerTile surface={s} /> },
  { slug: "typography-scale-card", name: "Typography Scale Card", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "md", render: (s) => <TypographyScaleCard surface={s} /> },
  { slug: "css-shadow-lab", name: "CSS Shadow Lab", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "sm", render: (s) => <CssShadowLab surface={s} /> },
  { slug: "aspect-ratio-calc", name: "Aspect Ratio Calc", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "sm", render: (s) => <AspectRatioCalc surface={s} /> },
  { slug: "creator-revenue-card", name: "Creator Revenue Card", catDir: "design-creator", category: "Design, Color & Creator Tools", span: "md", render: (s) => <CreatorRevenueCard surface={s} /> },

  // 15. Sports, Gaming & Esports (6)
  { slug: "live-match-scoreboard", name: "Live Match Scoreboard", catDir: "esports", category: "Sports, Gaming & Esports", span: "md", render: (s) => <LiveMatchScoreboard surface={s} /> },
  { slug: "esports-series-tracker", name: "Esports Series Tracker", catDir: "esports", category: "Sports, Gaming & Esports", span: "md", render: (s) => <EsportsSeriesTracker surface={s} /> },
  { slug: "player-kd-stats", name: "Player K/D Stats", catDir: "esports", category: "Sports, Gaming & Esports", span: "sm", render: (s) => <PlayerKdStats surface={s} /> },
  { slug: "server-ping-grid", name: "Server Ping Grid", catDir: "esports", category: "Sports, Gaming & Esports", span: "sm", render: (s) => <ServerPingGrid surface={s} /> },
  { slug: "xp-level-progress", name: "XP Level Progress", catDir: "esports", category: "Sports, Gaming & Esports", span: "md", render: (s) => <XpLevelProgress surface={s} /> },
  { slug: "tournament-bracket-mini", name: "Tournament Bracket Mini", catDir: "esports", category: "Sports, Gaming & Esports", span: "lg", render: (s) => <TournamentBracketMini surface={s} /> },

  // 16. SaaS Operations & Support (6)
  { slug: "support-ticket-queue", name: "Support Ticket Queue", catDir: "saas-ops", category: "SaaS Operations & Support", span: "lg", render: (s) => <SupportTicketQueue surface={s} /> },
  { slug: "nps-score-gauge", name: "NPS Score Gauge", catDir: "saas-ops", category: "SaaS Operations & Support", span: "sm", render: (s) => <NpsScoreGauge surface={s} /> },
  { slug: "feature-flag-toggles", name: "Feature Flag Toggles", catDir: "saas-ops", category: "SaaS Operations & Support", span: "md", render: (s) => <FeatureFlagToggles surface={s} /> },
  { slug: "webhook-delivery-log", name: "Webhook Delivery Log", catDir: "saas-ops", category: "SaaS Operations & Support", span: "md", render: (s) => <WebhookDeliveryLog surface={s} /> },
  { slug: "active-sessions-map", name: "Active Sessions Map", catDir: "saas-ops", category: "SaaS Operations & Support", span: "sm", render: (s) => <ActiveSessionsMap surface={s} /> },
  { slug: "changelog-release-tile", name: "Changelog Release Tile", catDir: "saas-ops", category: "SaaS Operations & Support", span: "md", render: (s) => <ChangelogReleaseTile surface={s} /> },

  // 17. E-Commerce & Storefront (7)
  { slug: "flash-sale-countdown", name: "Flash Sale Countdown", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "md", render: (s) => <FlashSaleCountdown surface={s} /> },
  { slug: "cart-summary-mini", name: "Cart Summary Mini", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "sm", render: (s) => <CartSummaryMini surface={s} /> },
  { slug: "product-rating-breakdown", name: "Product Rating Breakdown", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "md", render: (s) => <ProductRatingBreakdown surface={s} /> },
  { slug: "inventory-stock-alert", name: "Inventory Stock Alert", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "sm", render: (s) => <InventoryStockAlert surface={s} /> },
  { slug: "live-orders-ticker", name: "Live Orders Ticker", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "md", render: (s) => <LiveOrdersTicker surface={s} /> },
  { slug: "return-rate-gauge", name: "Return Rate Gauge", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "sm", render: (s) => <ReturnRateGauge surface={s} /> },
  { slug: "coupon-redemption-card", name: "Coupon Redemption Card", catDir: "ecommerce", category: "E-Commerce & Storefront", span: "md", render: (s) => <CouponRedemptionCard surface={s} /> },

  // 18. Study, Learning & Academic (6)
  { slug: "flashcard-flip-tile", name: "Flashcard Flip Tile", catDir: "study", category: "Study, Learning & Academic", span: "md", render: (s) => <FlashcardFlipTile surface={s} /> },
  { slug: "exam-countdown-card", name: "Exam Countdown Card", catDir: "study", category: "Study, Learning & Academic", span: "sm", render: (s) => <ExamCountdownCard surface={s} /> },
  { slug: "course-progress-tracker", name: "Course Progress Tracker", catDir: "study", category: "Study, Learning & Academic", span: "md", render: (s) => <CourseProgressTracker surface={s} /> },
  { slug: "study-streak-flame", name: "Study Streak Flame", catDir: "study", category: "Study, Learning & Academic", span: "sm", render: (s) => <StudyStreakFlame surface={s} /> },
  { slug: "reading-time-tracker", name: "Reading Time Tracker", catDir: "study", category: "Study, Learning & Academic", span: "md", render: (s) => <ReadingTimeTracker surface={s} /> },
  { slug: "gpa-grade-calculator", name: "GPA Grade Calculator", catDir: "study", category: "Study, Learning & Academic", span: "sm", render: (s) => <GpaGradeCalculator surface={s} /> },

  // 19. Cybersecurity, Auth & Privacy (6)
  { slug: "totp-2fa-code-tile", name: "TOTP 2FA Code Tile", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "sm", render: (s) => <Totp2faCodeTile surface={s} /> },
  { slug: "password-strength-lab", name: "Password Strength Lab", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "md", render: (s) => <PasswordStrengthLab surface={s} /> },
  { slug: "vpn-tunnel-switch", name: "VPN Tunnel Switch", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "sm", render: (s) => <VpnTunnelSwitch surface={s} /> },
  { slug: "active-api-keys-card", name: "Active API Keys Card", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "md", render: (s) => <ActiveApiKeysCard surface={s} /> },
  { slug: "threat-shield-counter", name: "Threat Shield Counter", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "sm", render: (s) => <ThreatShieldCounter surface={s} /> },
  { slug: "session-audit-log", name: "Session Audit Log", catDir: "security", category: "Cybersecurity, Auth & Privacy", span: "lg", render: (s) => <SessionAuditLog surface={s} /> },

  // 20. Database, Cloud & DevOps (7)
  { slug: "db-query-latency-card", name: "DB Query Latency Card", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "md", render: (s) => <DbQueryLatencyCard surface={s} /> },
  { slug: "redis-cache-hit-ring", name: "Redis Cache Hit Ring", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "sm", render: (s) => <RedisCacheHitRing surface={s} /> },
  { slug: "docker-containers-tile", name: "Docker Containers Tile", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "lg", render: (s) => <DockerContainersTile surface={s} /> },
  { slug: "cloud-spend-meter", name: "Cloud Spend Meter", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "md", render: (s) => <CloudSpendMeter surface={s} /> },
  { slug: "cron-job-scheduler", name: "Cron Job Scheduler", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "md", render: (s) => <CronJobScheduler surface={s} /> },
  { slug: "edge-region-status", name: "Edge Region Status", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "sm", render: (s) => <EdgeRegionStatus surface={s} /> },
  { slug: "log-stream-mini", name: "Log Stream Mini", catDir: "database-cloud", category: "Database, Cloud & DevOps", span: "lg", render: (s) => <LogStreamMini surface={s} /> },

  // 21. Content, Writing & Publishing (6)
  { slug: "word-count-goal-ring", name: "Word Count Goal Ring", catDir: "publishing", category: "Content, Writing & Publishing", span: "sm", render: (s) => <WordCountGoalRing surface={s} /> },
  { slug: "newsletter-growth-card", name: "Newsletter Growth Card", catDir: "publishing", category: "Content, Writing & Publishing", span: "md", render: (s) => <NewsletterGrowthCard surface={s} /> },
  { slug: "social-post-scheduler", name: "Social Post Scheduler", catDir: "publishing", category: "Content, Writing & Publishing", span: "lg", render: (s) => <SocialPostScheduler surface={s} /> },
  { slug: "markdown-live-preview", name: "Markdown Live Preview", catDir: "publishing", category: "Content, Writing & Publishing", span: "md", render: (s) => <MarkdownLivePreview surface={s} /> },
  { slug: "seo-health-score", name: "SEO Health Score", catDir: "publishing", category: "Content, Writing & Publishing", span: "sm", render: (s) => <SeoHealthScore surface={s} /> },
  { slug: "bookmark-vault-tile", name: "Bookmark Vault Tile", catDir: "publishing", category: "Content, Writing & Publishing", span: "md", render: (s) => <BookmarkVaultTile surface={s} /> },

  // 22. Mobility, EV & Automotive (6)
  { slug: "ev-battery-range-card", name: "EV Battery Range Card", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "md", render: (s) => <EvBatteryRangeCard surface={s} /> },
  { slug: "tire-pressure-grid", name: "Tire Pressure Grid", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "sm", render: (s) => <TirePressureGrid surface={s} /> },
  { slug: "trip-odometer-tile", name: "Trip Odometer Tile", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "md", render: (s) => <TripOdometerTile surface={s} /> },
  { slug: "vehicle-climate-remote", name: "Vehicle Climate Remote", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "sm", render: (s) => <VehicleClimateRemote surface={s} /> },
  { slug: "charging-cost-summary", name: "Charging Cost Summary", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "sm", render: (s) => <ChargingCostSummary surface={s} /> },
  { slug: "speedometer-arc-gauge", name: "Speedometer Arc Gauge", catDir: "mobility-ev", category: "Mobility, EV & Automotive", span: "sm", render: (s) => <SpeedometerArcGauge surface={s} /> },

  // 23. Food, Coffee & Lifestyle (6)
  { slug: "caffeine-intake-tracker", name: "Caffeine Intake Tracker", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "sm", render: (s) => <CaffeineIntakeTracker surface={s} /> },
  { slug: "macro-nutrition-rings", name: "Macro Nutrition Rings", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "md", render: (s) => <MacroNutritionRings surface={s} /> },
  { slug: "pour-over-brew-timer", name: "Pour Over Brew Timer", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "sm", render: (s) => <PourOverBrewTimer surface={s} /> },
  { slug: "mood-journal-checkin", name: "Mood Journal Checkin", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "sm", render: (s) => <MoodJournalCheckin surface={s} /> },
  { slug: "plant-watering-reminder", name: "Plant Watering Reminder", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "md", render: (s) => <PlantWateringReminder surface={s} /> },
  { slug: "fasting-window-ring", name: "Fasting Window Ring", catDir: "food-lifestyle", category: "Food, Coffee & Lifestyle", span: "sm", render: (s) => <FastingWindowRing surface={s} /> },

  // 24. Utilities, Calculators & Mini Apps (6)
  { slug: "mini-calculator-tile", name: "Mini Calculator Tile", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "sm", render: (s) => <MiniCalculatorTile surface={s} /> },
  { slug: "unit-converter-mini", name: "Unit Converter Mini", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "md", render: (s) => <UnitConverterMini surface={s} /> },
  { slug: "dice-coin-randomizer", name: "Dice Coin Randomizer", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "sm", render: (s) => <DiceCoinRandomizer surface={s} /> },
  { slug: "qr-code-generator-tile", name: "QR Code Generator Tile", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "sm", render: (s) => <QrCodeGeneratorTile surface={s} /> },
  { slug: "white-noise-mixer", name: "White Noise Mixer", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "md", render: (s) => <WhiteNoiseMixer surface={s} /> },
  { slug: "keyboard-shortcut-deck", name: "Keyboard Shortcut Deck", catDir: "utilities", category: "Utilities, Calculators & Mini Apps", span: "md", render: (s) => <KeyboardShortcutDeck surface={s} /> },

  // 25. 3D Globes, Maps & Spatial Telemetry (6)
  { slug: "interactive-3d-globe", name: "Interactive 3D Globe", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "lg", is3d: true, render: (s) => <Interactive3DGlobe surface={s} /> },
  { slug: "3d-server-rack-tower", name: "3D Server Rack Tower", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "sm", is3d: true, render: (s) => <ThreeDServerRackTower surface={s} /> },
  { slug: "3d-edge-latency-radar", name: "3D Edge Latency Radar", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "md", is3d: true, render: (s) => <ThreeDEdgeLatencyRadar surface={s} /> },
  { slug: "3d-flight-path-globe", name: "3D Flight Path Globe", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "md", is3d: true, render: (s) => <ThreeDFlightPathGlobe surface={s} /> },
  { slug: "3d-terrain-elevation-tile", name: "3D Terrain Elevation Tile", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "md", is3d: true, render: (s) => <ThreeDTerrainElevationTile surface={s} /> },
  { slug: "3d-compass-gyro-sphere", name: "3D Compass Gyro Sphere", catDir: "3d/spatial", category: "3D Globes, Maps & Spatial Telemetry", span: "sm", is3d: true, render: (s) => <ThreeDCompassGyroSphere surface={s} /> },

  // 26. 3D Analytics, Charts & Finance (6)
  { slug: "3d-bar-chart-bento", name: "3D Bar Chart Bento", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "md", is3d: true, render: (s) => <ThreeDBarChartBento surface={s} /> },
  { slug: "3d-donut-allocation", name: "3D Donut Allocation", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "sm", is3d: true, render: (s) => <ThreeDDonutAllocation surface={s} /> },
  { slug: "3d-crypto-coin-vault", name: "3D Crypto Coin Vault", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "sm", is3d: true, render: (s) => <ThreeDCryptoCoinVault surface={s} /> },
  { slug: "3d-credit-card-tilt", name: "3D Credit Card Tilt", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "md", is3d: true, render: (s) => <ThreeDCreditCardTilt surface={s} /> },
  { slug: "3d-wave-revenue-ribbon", name: "3D Wave Revenue Ribbon", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "md", is3d: true, render: (s) => <ThreeDWaveRevenueRibbon surface={s} /> },
  { slug: "3d-portfolio-cubes", name: "3D Portfolio Cubes", catDir: "3d/analytics", category: "3D Analytics, Charts & Finance", span: "lg", is3d: true, render: (s) => <ThreeDPortfolioCubes surface={s} /> },

  // 27. 3D Clocks, Weather & Ambient Objects (6)
  { slug: "3d-glass-analog-clock", name: "3D Glass Analog Clock", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "sm", is3d: true, render: (s) => <ThreeDGlassAnalogClock surface={s} /> },
  { slug: "3d-weather-sun-cloud", name: "3D Weather Sun Cloud", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "sm", is3d: true, render: (s) => <ThreeDWeatherSunCloud surface={s} /> },
  { slug: "3d-hourglass-timer", name: "3D Hourglass Timer", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "sm", is3d: true, render: (s) => <ThreeDHourglassTimer surface={s} /> },
  { slug: "3d-lunar-phase-orb", name: "3D Lunar Phase Orb", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "sm", is3d: true, render: (s) => <ThreeDLunarPhaseOrb surface={s} /> },
  { slug: "3d-solar-system-mini", name: "3D Solar System Mini", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "md", is3d: true, render: (s) => <ThreeDSolarSystemMini surface={s} /> },
  { slug: "3d-floating-calendar-block", name: "3D Floating Calendar Block", catDir: "3d/ambient", category: "3D Clocks, Weather & Ambient Objects", span: "sm", is3d: true, render: (s) => <ThreeDFloatingCalendarBlock surface={s} /> },

  // 28. 3D AI, Audio & Interactive Orbs (6)
  { slug: "3d-ai-voice-orb", name: "3D AI Voice Orb", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "sm", is3d: true, render: (s) => <ThreeDAiVoiceOrb surface={s} /> },
  { slug: "3d-audio-spectrum-ring", name: "3D Audio Spectrum Ring", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "md", is3d: true, render: (s) => <ThreeDAudioSpectrumRing surface={s} /> },
  { slug: "3d-neural-node-cluster", name: "3D Neural Node Cluster", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "lg", is3d: true, render: (s) => <ThreeDNeuralNodeCluster surface={s} /> },
  { slug: "3d-vinyl-record-player", name: "3D Vinyl Record Player", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "md", is3d: true, render: (s) => <ThreeDVinylRecordPlayer surface={s} /> },
  { slug: "3d-liquid-metal-blob", name: "3D Liquid Metal Blob", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "sm", is3d: true, render: (s) => <ThreeDLiquidMetalBlob surface={s} /> },
  { slug: "3d-hologram-assistant-badge", name: "3D Hologram Assistant Badge", catDir: "3d/ai-audio", category: "3D AI, Audio & Interactive Orbs", span: "md", is3d: true, render: (s) => <ThreeDHologramAssistantBadge surface={s} /> },

  // 29. 3D Hardware, Gaming & Micro-Toys (6)
  { slug: "3d-mechanical-keycap", name: "3D Mechanical Keycap", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDMechanicalKeycap surface={s} /> },
  { slug: "3d-physics-dice-roller", name: "3D Physics Dice Roller", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDPhysicsDiceRoller surface={s} /> },
  { slug: "3d-rubiks-mini-cube", name: "3D Rubiks Mini Cube", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDRubiksMiniCube surface={s} /> },
  { slug: "3d-battery-capsule", name: "3D Battery Capsule", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDBatteryCapsule surface={s} /> },
  { slug: "3d-cpu-chip-die", name: "3D CPU Chip Die", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "md", is3d: true, render: (s) => <ThreeDCpuChipDie surface={s} /> },
  { slug: "3d-joystick-controller", name: "3D Joystick Controller", catDir: "3d/hardware", category: "3D Hardware, Gaming & Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDJoystickController surface={s} /> },

  // 30. 3D Product, E-Commerce & Packaging (6)
  { slug: "3d-sneaker-turntable", name: "3D Sneaker Turntable", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "lg", is3d: true, render: (s) => <ThreeDSneakerTurntable surface={s} /> },
  { slug: "3d-product-box-unbox", name: "3D Product Box Unbox", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "sm", is3d: true, render: (s) => <ThreeDProductBoxUnbox surface={s} /> },
  { slug: "3d-perfume-glass-bottle", name: "3D Perfume Glass Bottle", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "sm", is3d: true, render: (s) => <ThreeDPerfumeGlassBottle surface={s} /> },
  { slug: "3d-smartwatch-showcase", name: "3D Smartwatch Showcase", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "md", is3d: true, render: (s) => <ThreeDSmartwatchShowcase surface={s} /> },
  { slug: "3d-gift-card-prism", name: "3D Gift Card Prism", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "md", is3d: true, render: (s) => <ThreeDGiftCardPrism surface={s} /> },
  { slug: "3d-badge-pass-lanyard", name: "3D Badge Pass Lanyard", catDir: "3d/commerce-3d", category: "3D Product, E-Commerce & Packaging", span: "sm", is3d: true, render: (s) => <ThreeDBadgePassLanyard surface={s} /> },

  // 31. 3D Science, Space & Biotech (6)
  { slug: "3d-dna-double-helix", name: "3D DNA Double Helix", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "sm", is3d: true, render: (s) => <ThreeDDnaDoubleHelix surface={s} /> },
  { slug: "3d-atom-orbital-model", name: "3D Atom Orbital Model", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "sm", is3d: true, render: (s) => <ThreeDAtomOrbitalModel surface={s} /> },
  { slug: "3d-black-hole-accretion", name: "3D Black Hole Accretion", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "md", is3d: true, render: (s) => <ThreeDBlackHoleAccretion surface={s} /> },
  { slug: "3d-satellite-orbit-tracker", name: "3D Satellite Orbit Tracker", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "md", is3d: true, render: (s) => <ThreeDSatelliteOrbitTracker surface={s} /> },
  { slug: "3d-molecule-viewer", name: "3D Molecule Viewer", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "sm", is3d: true, render: (s) => <ThreeDMoleculeViewer surface={s} /> },
  { slug: "3d-heart-pulse-mesh", name: "3D Heart Pulse Mesh", catDir: "3d/science", category: "3D Science, Space & Biotech", span: "sm", is3d: true, render: (s) => <ThreeDHeartPulseMesh surface={s} /> },

  // 32. 3D Architecture, Smart Home & Spatial UI (6)
  { slug: "3d-isometric-room-cutaway", name: "3D Isometric Room Cutaway", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "lg", is3d: true, render: (s) => <ThreeDIsometricRoomCutaway surface={s} /> },
  { slug: "3d-floorplan-heatmap", name: "3D Floorplan Heatmap", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "md", is3d: true, render: (s) => <ThreeDFloorplanHeatmap surface={s} /> },
  { slug: "3d-solar-roof-panel", name: "3D Solar Roof Panel", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "md", is3d: true, render: (s) => <ThreeDSolarRoofPanel surface={s} /> },
  { slug: "3d-smart-thermostat-puck", name: "3D Smart Thermostat Puck", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "sm", is3d: true, render: (s) => <ThreeDSmartThermostatPuck surface={s} /> },
  { slug: "3d-wind-turbine-tile", name: "3D Wind Turbine Tile", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "sm", is3d: true, render: (s) => <ThreeDWindTurbineTile surface={s} /> },
  { slug: "3d-ev-charging-pillar", name: "3D EV Charging Pillar", catDir: "3d/architecture-3d", category: "3D Architecture, Smart Home & Spatial UI", span: "sm", is3d: true, render: (s) => <ThreeDEvChargingPillar surface={s} /> },

  // 33. 3D Developer, Code & Cryptography (6)
  { slug: "3d-git-branch-tree", name: "3D Git Branch Tree", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "md", is3d: true, render: (s) => <ThreeDGitBranchTree surface={s} /> },
  { slug: "3d-encryption-padlock", name: "3D Encryption Padlock", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "sm", is3d: true, render: (s) => <ThreeDEncryptionPadlock surface={s} /> },
  { slug: "3d-database-cylinder-stack", name: "3D Database Cylinder Stack", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "sm", is3d: true, render: (s) => <ThreeDDatabaseCylinderStack surface={s} /> },
  { slug: "3d-api-packet-pipeline", name: "3D API Packet Pipeline", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "md", is3d: true, render: (s) => <ThreeDApiPacketPipeline surface={s} /> },
  { slug: "3d-docker-container-cubes", name: "3D Docker Container Cubes", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "md", is3d: true, render: (s) => <ThreeDDockerContainerCubes surface={s} /> },
  { slug: "3d-terminal-hologram-cube", name: "3D Terminal Hologram Cube", catDir: "3d/developer-3d", category: "3D Developer, Code & Cryptography", span: "sm", is3d: true, render: (s) => <ThreeDTerminalHologramCube surface={s} /> },

  // 34. 3D Creative, Shaders & Playful Micro-Toys (6)
  { slug: "3d-kinetic-newton-cradle", name: "3D Kinetic Newton Cradle", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "md", is3d: true, render: (s) => <ThreeDKineticNewtonCradle surface={s} /> },
  { slug: "3d-kaleidoscope-crystal", name: "3D Kaleidoscope Crystal", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDKaleidoscopeCrystal surface={s} /> },
  { slug: "3d-magnetic-pin-board", name: "3D Magnetic Pin Board", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "md", is3d: true, render: (s) => <ThreeDMagneticPinBoard surface={s} /> },
  { slug: "3d-origami-paper-plane", name: "3D Origami Paper Plane", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDOrigamiPaperPlane surface={s} /> },
  { slug: "3d-fidget-spinner-bearing", name: "3D Fidget Spinner Bearing", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDFidgetSpinnerBearing surface={s} /> },
  { slug: "3d-lava-lamp-capsule", name: "3D Lava Lamp Capsule", catDir: "3d/creative-3d", category: "3D Creative, Shaders & Playful Micro-Toys", span: "sm", is3d: true, render: (s) => <ThreeDLavaLampCapsule surface={s} /> },
]

function CopyLine({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(command).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/70 dark:bg-white/[0.04] px-3 py-2 font-mono text-xs">
      <span className="truncate">{command}</span>
      <button type="button" onClick={copy} aria-label={`Copy ${command}`} className="shrink-0 text-zinc-500 hover:text-emerald-500">
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}

const featured = [
  "mini-month-calendar", "flip-digital-clock", "daily-goals-rings",
  "sun-arc-tracker", "stock-ticker-card", "audio-visualizer-tile",
  "thermostat-dial", "github-contribution-mini", "minimal-analog-clock",
  "color-palette-widget", "monthly-budget-donut", "current-weather-tile",
]
const gallery = [
  ...featured.flatMap(slug => WIDGETS.filter(w => w.slug === slug)),
  ...WIDGETS.filter(w => !featured.includes(w.slug)),
]

export function WidgetsShowcase() {
  const { resolvedTheme, setTheme } = useTheme()
  const [surface, setSurface] = React.useState<VelocityWidgetSurface>("obsidian")
  const [category, setCategory] = React.useState<string>("All")
  const [sizeFilter, setSizeFilter] = React.useState<"all" | "sm" | "md" | "lg">("all")
  const [dimFilter, setDimFilter] = React.useState<"all" | "2d" | "3d">("all")
  const [query, setQuery] = React.useState("")
  const [savedSlugs, setSavedSlugs] = React.useState<string[]>([])
  const [showSavedOnly, setShowSavedOnly] = React.useState(false)
  const [activeWidget, setActiveWidget] = React.useState<WidgetEntry | null>(null)
  const [modalTab, setModalTab] = React.useState<"preview" | "code" | "install">("preview")
  const [modalTheme, setModalTheme] = React.useState<"site" | "dark" | "light">("site")
  const [pm, setPm] = React.useState<"npm" | "pnpm" | "yarn" | "bun">("npm")
  const [codeSource, setCodeSource] = React.useState<string>("")

  React.useEffect(() => {
    try {
      const slug = new URLSearchParams(window.location.search).get("widget")
      if (slug) setActiveWidget(WIDGETS.find(w => w.slug === slug) ?? null)
      const raw = window.localStorage.getItem("velocity-widgets-saved")
      if (raw) setSavedSlugs(JSON.parse(raw))
    } catch {
      // ignore
    }
  }, [])

  React.useEffect(() => {
    if (!activeWidget || modalTab !== "code") return
    let cancelled = false
    setCodeSource("Loading widget source...")
    fetch(`/examples/files/components/velocity/widgets/${activeWidget.catDir}/${activeWidget.slug}.tsx.txt`)
      .then((r) => (r.ok ? r.text() : "Source unavailable"))
      .then((txt) => {
        if (!cancelled) setCodeSource(txt)
      })
      .catch(() => {
        if (!cancelled) setCodeSource("Source unavailable")
      })
    return () => {
      cancelled = true
    }
  }, [activeWidget, modalTab])

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]
      try {
        window.localStorage.setItem("velocity-widgets-saved", JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const filtered = gallery.filter((w) => {
    if (showSavedOnly && !savedSlugs.includes(w.slug)) return false
    if (category !== "All" && w.category !== category) return false
    if (dimFilter === "3d" && !w.is3d) return false
    if (dimFilter === "2d" && w.is3d) return false
    if (sizeFilter !== "all" && w.span !== sizeFilter) return false
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      return w.name.toLowerCase().includes(q) || w.slug.includes(q) || w.category.toLowerCase().includes(q)
    }
    return true
  })

  const cliMap = activeWidget
    ? {
        npm: `npx velocity-ui@latest add ${activeWidget.slug}`,
        pnpm: `pnpm dlx velocity-ui@latest add ${activeWidget.slug}`,
        yarn: `yarn dlx velocity-ui@latest add ${activeWidget.slug}`,
        bun: `bunx --bun velocity-ui@latest add ${activeWidget.slug}`,
      }
    : null

  const [options, setOptions] = React.useState(false)
  const [limit, setLimit] = React.useState(12)
  React.useEffect(() => setLimit(12), [category, query, dimFilter, sizeFilter, showSavedOnly])
  React.useEffect(() => {
    if (!activeWidget) return
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setActiveWidget(null) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [activeWidget])
  function reset() {
    setQuery("")
    setCategory("All")
    setShowSavedOnly(false)
    setDimFilter("all")
    setSizeFilter("all")
    setSurface("obsidian")
  }

  return (
    <div className="widget-library">
      <header className="wg-nav">
        <div>
          <a className="velocity-nav-brand" href="/" aria-label="Velocity UI home" />
          <nav>
            <a href="/">Home</a><a href="/#components">Components</a><a href="/#blocks">Blocks</a>
            <a href="/widgets" aria-current="page">Widgets</a>
            <a href="/docs/guide/introduction">Documentation</a><a href="/mcp">MCP</a>
          </nav>
          <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun className="hidden dark:block" size={18}/><Moon className="dark:hidden" size={18}/>
          </button>
          <a href="/docs/guide/installation">Get started</a>
        </div>
      </header>
      <main className="wg-main">
        <div className="wg-intro">
          <h1>Widgets</h1>
          <p>Try a widget, change its finish, and take the React code.</p>
          <label>
            <Search size={18}/>
            <input type="search" aria-label="Search widgets" placeholder="Search clocks, charts, weather…" value={query} onChange={e => setQuery(e.target.value)} />
          </label>
        </div>
        <div className="wg-controls">
          <div role="group" aria-label="Widget type">
            {(["all","2d","3d"] as const).map(id =>
              <button key={id} aria-pressed={!showSavedOnly && dimFilter === id} onClick={() => {setDimFilter(id); setShowSavedOnly(false)}}>
                {id === "all" ? "All widgets" : id.toUpperCase()}
              </button>)}
            <button aria-pressed={showSavedOnly} onClick={() => {setDimFilter("all"); setShowSavedOnly(!showSavedOnly)}}><Bookmark size={15}/>Saved</button>
          </div>
          <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="All">All categories</option>
            {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
          </select>
          <button aria-expanded={options} onClick={() => setOptions(!options)}><SlidersHorizontal size={15}/>Filters{sizeFilter !== "all" || surface !== "obsidian" ? " •" : ""}</button>
        </div>
        {options && <div className="wg-filters">
          <label>Size <select value={sizeFilter} onChange={e => setSizeFilter(e.target.value as typeof sizeFilter)}>
            <option value="all">Any size</option><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option>
          </select></label>
          <label>Finish <select value={surface} onChange={e => setSurface(e.target.value as VelocityWidgetSurface)}>
            <option value="obsidian">Obsidian</option><option value="glass">Glass</option><option value="elevated">Elevated</option>
          </select></label>
          <button onClick={reset}>Reset all</button>
        </div>}
        <div className="wg-grid">
          {filtered.slice(0,limit).map(w => {
            const saved = savedSlugs.includes(w.slug)
            return <article key={w.slug} data-widget-slug={w.slug} data-format={w.span}>
              <div className="wg-stage">{w.render(surface)}</div>
              <div className="wg-caption">
                <button onClick={() => {setActiveWidget(w); setModalTab("preview")}}>{w.name}</button>
                <button aria-label={"Bookmark " + w.name} aria-pressed={saved} onClick={() => toggleSave(w.slug)}><Bookmark size={16} fill={saved ? "currentColor" : "none"}/></button>
                <button aria-label={"View code for " + w.name} onClick={() => {setActiveWidget(w); setModalTab("code")}}><Code2 size={17}/></button>
                <a href={"/docs/" + w.slug} aria-label={"Docs for " + w.name}><BookOpen size={16}/></a>
              </div>
            </article>
          })}
        </div>
        {!filtered.length && <div className="wg-empty"><p>{showSavedOnly && !savedSlugs.length ? "Bookmark a widget to save it here." : "No matching widgets."}</p><button onClick={reset}>Show all widgets</button></div>}
        {limit < filtered.length && <button className="wg-more" onClick={() => setLimit(limit + 12)}>Show more widgets</button>}
      </main>

      {activeWidget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeWidget.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#0B0B0D] shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/[0.08] dark:border-white/[0.08] px-6 py-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
                  {activeWidget.category} · {activeWidget.span}
                </div>
                <h2 className="text-lg font-bold">{activeWidget.name}</h2>
              </div>
              <button
                type="button"
                aria-label="Close widget modal"
                onClick={() => setActiveWidget(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.1] hover:bg-zinc-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.06] px-6 py-2.5 text-xs">
              <div className="flex items-center gap-1">
                {([
                  { id: "preview", label: "Preview", Icon: Eye },
                  { id: "code", label: "Code", Icon: Code2 },
                  { id: "install", label: "Install", Icon: Terminal },
                ] as const).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setModalTab(id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition",
                      modalTab === id ? "bg-zinc-900 text-white dark:bg-white dark:text-black" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>
              <a href={`/docs/${activeWidget.slug}`} className="inline-flex items-center gap-1 text-emerald-500 font-medium hover:underline">
                <BookOpen className="h-3.5 w-3.5" /> Full Documentation
              </a>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {modalTab === "preview" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Interactive Live Preview</span>
                    <div className="flex gap-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] p-0.5 text-[10px]">
                      {(["site", "dark", "light"] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setModalTheme(t)}
                          className={cn("rounded-full px-2.5 py-0.5 capitalize font-medium", modalTheme === t ? "bg-zinc-900 text-white dark:bg-white dark:text-black" : "text-zinc-500")}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    className={cn(
                      "flex min-h-[280px] items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/[0.07] p-6",
                      modalTheme === "dark" && "dark bg-[#050507]",
                      modalTheme === "light" && "bg-zinc-100 text-zinc-950",
                      modalTheme === "site" && "bg-zinc-100/70 dark:bg-[#050507]",
                    )}
                  >
                    {activeWidget.render(surface)}
                  </div>
                </div>
              )}

              {modalTab === "code" && (
                <pre className="overflow-x-auto rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-950 p-4 font-mono text-xs text-zinc-100 leading-relaxed">
                  <code>{codeSource}</code>
                </pre>
              )}

              {modalTab === "install" && cliMap && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Velocity CLI</span>
                      <div className="flex gap-1 text-[10px]">
                        {(["npm", "pnpm", "yarn", "bun"] as const).map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setPm(k)}
                            className={cn("rounded-full px-2.5 py-0.5 font-mono font-semibold", pm === k ? "bg-emerald-500 text-zinc-950" : "text-zinc-500")}
                          >
                            {k}
                          </button>
                        ))}
                      </div>
                    </div>
                    <CopyLine command={cliMap[pm]} />
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold">Package Install</div>
                    <CopyLine command="npm install velocity-ui-labs" />
                    <CopyLine
                      command={`import { ${activeWidget.slug.split("-").map((s) => s[0].toUpperCase() + s.slice(1)).join("")} } from "velocity-ui-labs/widgets/${activeWidget.slug}"`}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold">Manual Import Path</div>
                    <CopyLine command={`npm install lucide-react class-variance-authority clsx tailwind-merge`} />
                    <CopyLine
                      command={`@/components/velocity/widgets/${activeWidget.catDir}/${activeWidget.slug}`}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
