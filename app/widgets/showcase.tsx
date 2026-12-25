"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { BookOpen, Code2, Moon, Sun, LayoutGrid } from "lucide-react"
import { Logo } from "../brand"
import {
  type VelocityWidgetSurface,
  // 1. Productivity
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
  // 2. Clocks
  AnalogStopwatch,
  ScrollWheelTimePicker,
  MinimalAnalogClock,
  ClassicAnalogClock,
  WorldClockStrip,
  FlipDigitalClock,
  IntervalTimer,
  EventCountdownTile,
  // 3. Calendars
  MiniMonthCalendar,
  WeekStripCalendar,
  DateRangeWidget,
  BirthdayMilestoneCard,
  BookingSlotPicker,
  YearProgressGrid,
  // 4. Weather
  WeatherCurrentTile,
  HourlyForecastStrip,
  AirQualityGauge,
  UvSunArcWidget,
  WindCompassDial,
  MoonPhaseCard,
  // 5. Finance
  StockTickerSpark,
  PortfolioAllocationDonut,
  CurrencyPairConverter,
  SpendBudgetMeter,
  CryptoWatchlistTile,
  SubscriptionRenewalTile,
  // 6. Media
  NowPlayingTurntable,
  AudioEqVisualizer,
  PodcastChapterPlayer,
  AmbientSoundMixer,
  VoiceMemoRecorder,
  VideoClipPreview,
  // 7. System
  CpuRamSparkTile,
  DeployStatusFeed,
  UptimeSlaHeatmap,
  ApiLatencyGauge,
  GithubCommitPulse,
  DockerContainerStats,
  // 8. AI
  AiTokenBudgetTile,
  AiQuickPromptWidget,
  McpServerHealthTile,
  ModelBenchmarkMini,
  // 9. Wellness
  HydrationTrackerTile,
  SleepStagesSummary,
  StepCadenceCounter,
  BreathingPacerWidget,
  // 10. Controls
  SmartThermostatDial,
  BatteryDevicesStack,
  FocusModeSwitches,
  WifiSpeedMeter,
} from "@/components/velocity/widgets"
import { cn } from "@/lib/utils"

interface WidgetEntry {
  slug: string
  name: string
  category: string
  span: "sm" | "md" | "lg"
  render: (surface: VelocityWidgetSurface) => React.ReactNode
}

const CATEGORIES = [
  "All",
  "Productivity & Scheduling",
  "Clocks, Timers & Time Pickers",
  "Calendars & Date Pickers",
  "Weather & Environment",
  "Finance, Markets & Billing",
  "Media, Audio & Controls",
  "System, DevOps & Telemetry",
  "AI, Agents & Prompt Utilities",
  "Health, Fitness & Wellness",
  "Quick Controls, Appearance & Devices",
] as const

const WIDGETS: WidgetEntry[] = [
  // Productivity (10)
  { slug: "day-agenda-compact", name: "Day Agenda Compact", category: "Productivity & Scheduling", span: "sm", render: (s) => <DayAgendaCompact surface={s} /> },
  { slug: "up-next-card", name: "Up Next Card", category: "Productivity & Scheduling", span: "sm", render: (s) => <UpNextCard surface={s} /> },
  { slug: "schedule-board", name: "Schedule Board", category: "Productivity & Scheduling", span: "lg", render: (s) => <ScheduleBoard surface={s} /> },
  { slug: "multi-day-timeline", name: "Multi Day Timeline", category: "Productivity & Scheduling", span: "lg", render: (s) => <MultiDayTimeline surface={s} /> },
  { slug: "pomodoro-focus", name: "Pomodoro Focus", category: "Productivity & Scheduling", span: "md", render: (s) => <PomodoroFocus surface={s} /> },
  { slug: "task-checklist", name: "Task Checklist", category: "Productivity & Scheduling", span: "md", render: (s) => <TaskChecklist surface={s} /> },
  { slug: "habit-streak-matrix", name: "Habit Streak Matrix", category: "Productivity & Scheduling", span: "md", render: (s) => <HabitStreakMatrix surface={s} /> },
  { slug: "quick-note-pad", name: "Quick Note Pad", category: "Productivity & Scheduling", span: "sm", render: (s) => <QuickNotePad surface={s} /> },
  { slug: "meeting-countdown", name: "Meeting Countdown", category: "Productivity & Scheduling", span: "md", render: (s) => <MeetingCountdown surface={s} /> },
  { slug: "daily-goals-rings", name: "Daily Goals Rings", category: "Productivity & Scheduling", span: "sm", render: (s) => <DailyGoalsRings surface={s} /> },

  // Clocks (8)
  { slug: "analog-stopwatch", name: "Analog Stopwatch", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <AnalogStopwatch surface={s} /> },
  { slug: "scroll-wheel-time-picker", name: "Scroll Wheel Time Picker", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <ScrollWheelTimePicker surface={s} /> },
  { slug: "minimal-analog-clock", name: "Minimal Analog Clock", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <MinimalAnalogClock surface={s} /> },
  { slug: "classic-analog-clock", name: "Classic Analog Clock", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <ClassicAnalogClock surface={s} /> },
  { slug: "world-clock-strip", name: "World Clock Strip", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <WorldClockStrip surface={s} /> },
  { slug: "flip-digital-clock", name: "Flip Digital Clock", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <FlipDigitalClock surface={s} /> },
  { slug: "interval-timer", name: "Interval Timer", category: "Clocks, Timers & Time Pickers", span: "md", render: (s) => <IntervalTimer surface={s} /> },
  { slug: "event-countdown-tile", name: "Event Countdown Tile", category: "Clocks, Timers & Time Pickers", span: "sm", render: (s) => <EventCountdownTile surface={s} /> },

  // Calendars (6)
  { slug: "mini-month-calendar", name: "Mini Month Calendar", category: "Calendars & Date Pickers", span: "sm", render: (s) => <MiniMonthCalendar surface={s} /> },
  { slug: "week-strip-calendar", name: "Week Strip Calendar", category: "Calendars & Date Pickers", span: "md", render: (s) => <WeekStripCalendar surface={s} /> },
  { slug: "date-range-widget", name: "Date Range Widget", category: "Calendars & Date Pickers", span: "lg", render: (s) => <DateRangeWidget surface={s} /> },
  { slug: "birthday-milestone-card", name: "Birthday Milestone Card", category: "Calendars & Date Pickers", span: "sm", render: (s) => <BirthdayMilestoneCard surface={s} /> },
  { slug: "booking-slot-picker", name: "Booking Slot Picker", category: "Calendars & Date Pickers", span: "md", render: (s) => <BookingSlotPicker surface={s} /> },
  { slug: "year-progress-grid", name: "Year Progress Grid", category: "Calendars & Date Pickers", span: "md", render: (s) => <YearProgressGrid surface={s} /> },

  // Weather (6)
  { slug: "weather-current-tile", name: "Weather Current Tile", category: "Weather & Environment", span: "sm", render: (s) => <WeatherCurrentTile surface={s} /> },
  { slug: "hourly-forecast-strip", name: "Hourly Forecast Strip", category: "Weather & Environment", span: "md", render: (s) => <HourlyForecastStrip surface={s} /> },
  { slug: "air-quality-gauge", name: "Air Quality Gauge", category: "Weather & Environment", span: "sm", render: (s) => <AirQualityGauge surface={s} /> },
  { slug: "uv-sun-arc-widget", name: "UV Sun Arc Widget", category: "Weather & Environment", span: "md", render: (s) => <UvSunArcWidget surface={s} /> },
  { slug: "wind-compass-dial", name: "Wind Compass Dial", category: "Weather & Environment", span: "sm", render: (s) => <WindCompassDial surface={s} /> },
  { slug: "moon-phase-card", name: "Moon Phase Card", category: "Weather & Environment", span: "sm", render: (s) => <MoonPhaseCard surface={s} /> },

  // Finance (6)
  { slug: "stock-ticker-spark", name: "Stock Ticker Spark", category: "Finance, Markets & Billing", span: "sm", render: (s) => <StockTickerSpark surface={s} /> },
  { slug: "portfolio-allocation-donut", name: "Portfolio Allocation Donut", category: "Finance, Markets & Billing", span: "lg", render: (s) => <PortfolioAllocationDonut surface={s} /> },
  { slug: "currency-pair-converter", name: "Currency Pair Converter", category: "Finance, Markets & Billing", span: "md", render: (s) => <CurrencyPairConverter surface={s} /> },
  { slug: "spend-budget-meter", name: "Spend Budget Meter", category: "Finance, Markets & Billing", span: "md", render: (s) => <SpendBudgetMeter surface={s} /> },
  { slug: "crypto-watchlist-tile", name: "Crypto Watchlist Tile", category: "Finance, Markets & Billing", span: "lg", render: (s) => <CryptoWatchlistTile surface={s} /> },
  { slug: "subscription-renewal-tile", name: "Subscription Renewal Tile", category: "Finance, Markets & Billing", span: "sm", render: (s) => <SubscriptionRenewalTile surface={s} /> },

  // Media (6)
  { slug: "now-playing-turntable", name: "Now Playing Turntable", category: "Media, Audio & Controls", span: "md", render: (s) => <NowPlayingTurntable surface={s} /> },
  { slug: "audio-eq-visualizer", name: "Audio EQ Visualizer", category: "Media, Audio & Controls", span: "sm", render: (s) => <AudioEqVisualizer surface={s} /> },
  { slug: "podcast-chapter-player", name: "Podcast Chapter Player", category: "Media, Audio & Controls", span: "md", render: (s) => <PodcastChapterPlayer surface={s} /> },
  { slug: "ambient-sound-mixer", name: "Ambient Sound Mixer", category: "Media, Audio & Controls", span: "lg", render: (s) => <AmbientSoundMixer surface={s} /> },
  { slug: "voice-memo-recorder", name: "Voice Memo Recorder", category: "Media, Audio & Controls", span: "sm", render: (s) => <VoiceMemoRecorder surface={s} /> },
  { slug: "video-clip-preview", name: "Video Clip Preview", category: "Media, Audio & Controls", span: "md", render: (s) => <VideoClipPreview surface={s} /> },

  // System (6)
  { slug: "cpu-ram-spark-tile", name: "CPU RAM Spark Tile", category: "System, DevOps & Telemetry", span: "sm", render: (s) => <CpuRamSparkTile surface={s} /> },
  { slug: "deploy-status-feed", name: "Deploy Status Feed", category: "System, DevOps & Telemetry", span: "md", render: (s) => <DeployStatusFeed surface={s} /> },
  { slug: "uptime-sla-heatmap", name: "Uptime SLA Heatmap", category: "System, DevOps & Telemetry", span: "md", render: (s) => <UptimeSlaHeatmap surface={s} /> },
  { slug: "api-latency-gauge", name: "API Latency Gauge", category: "System, DevOps & Telemetry", span: "sm", render: (s) => <ApiLatencyGauge surface={s} /> },
  { slug: "github-commit-pulse", name: "GitHub Commit Pulse", category: "System, DevOps & Telemetry", span: "md", render: (s) => <GithubCommitPulse surface={s} /> },
  { slug: "docker-container-stats", name: "Docker Container Stats", category: "System, DevOps & Telemetry", span: "lg", render: (s) => <DockerContainerStats surface={s} /> },

  // AI (4)
  { slug: "ai-token-budget-tile", name: "AI Token Budget Tile", category: "AI, Agents & Prompt Utilities", span: "sm", render: (s) => <AiTokenBudgetTile surface={s} /> },
  { slug: "ai-quick-prompt-widget", name: "AI Quick Prompt Widget", category: "AI, Agents & Prompt Utilities", span: "md", render: (s) => <AiQuickPromptWidget surface={s} /> },
  { slug: "mcp-server-health-tile", name: "MCP Server Health Tile", category: "AI, Agents & Prompt Utilities", span: "sm", render: (s) => <McpServerHealthTile surface={s} /> },
  { slug: "model-benchmark-mini", name: "Model Benchmark Mini", category: "AI, Agents & Prompt Utilities", span: "md", render: (s) => <ModelBenchmarkMini surface={s} /> },

  // Wellness (4)
  { slug: "hydration-tracker-tile", name: "Hydration Tracker Tile", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <HydrationTrackerTile surface={s} /> },
  { slug: "sleep-stages-summary", name: "Sleep Stages Summary", category: "Health, Fitness & Wellness", span: "md", render: (s) => <SleepStagesSummary surface={s} /> },
  { slug: "step-cadence-counter", name: "Step Cadence Counter", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <StepCadenceCounter surface={s} /> },
  { slug: "breathing-pacer-widget", name: "Breathing Pacer Widget", category: "Health, Fitness & Wellness", span: "sm", render: (s) => <BreathingPacerWidget surface={s} /> },

  // Controls (4)
  { slug: "smart-thermostat-dial", name: "Smart Thermostat Dial", category: "Quick Controls, Appearance & Devices", span: "sm", render: (s) => <SmartThermostatDial surface={s} /> },
  { slug: "battery-devices-stack", name: "Battery Devices Stack", category: "Quick Controls, Appearance & Devices", span: "md", render: (s) => <BatteryDevicesStack surface={s} /> },
  { slug: "focus-mode-switches", name: "Focus Mode Switches", category: "Quick Controls, Appearance & Devices", span: "md", render: (s) => <FocusModeSwitches surface={s} /> },
  { slug: "wifi-speed-meter", name: "Wi-Fi Speed Meter", category: "Quick Controls, Appearance & Devices", span: "sm", render: (s) => <WifiSpeedMeter surface={s} /> },
]

export function WidgetsShowcase() {
  const { resolvedTheme, setTheme } = useTheme()
  const [surface, setSurface] = React.useState<VelocityWidgetSurface>("obsidian")
  const [category, setCategory] = React.useState<string>("All")

  const filtered = category === "All" ? WIDGETS : WIDGETS.filter((w) => w.category === category)

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#050507] text-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-30 border-b border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-[#050507]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 h-14">
          <div className="flex items-center gap-6">
            <Logo />
            <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <a href="/#home" className="hover:text-zinc-950 dark:hover:text-white transition">Home</a>
              <a href="/#components" className="hover:text-zinc-950 dark:hover:text-white transition">Components</a>
              <a href="/#blocks" className="hover:text-zinc-950 dark:hover:text-white transition">Blocks</a>
              <a href="/widgets" className="text-zinc-950 dark:text-white font-semibold">Widgets</a>
              <a href="/docs/guide/introduction" className="hover:text-zinc-950 dark:hover:text-white transition">Documentation</a>
              <a href="/mcp" className="hover:text-zinc-950 dark:hover:text-white transition">MCP</a>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.1] hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition"
            >
              <Sun className="hidden dark:block h-4 w-4" />
              <Moon className="dark:hidden h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-500">
              <LayoutGrid className="h-3.5 w-3.5" />
              60 Original Bento Widgets · 10 Categories
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Velocity Widgets</h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Clean-room React &amp; Tailwind Bento widgets built on Velocity&apos;s multi-size container grid engine (sm 1×1, md 2×1, lg 2×2) with tabular numerals and live interactive controls.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0B0B0D] p-1 text-xs">
            {(["obsidian", "glass", "elevated"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSurface(s)}
                className={cn(
                  "rounded-full px-3 py-1 font-medium capitalize transition",
                  surface === s
                    ? "bg-emerald-500 text-zinc-950 font-semibold"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const count = cat === "All" ? WIDGETS.length : WIDGETS.filter((w) => w.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition",
                  category === cat
                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 hover:border-black/20 dark:hover:border-white/20",
                )}
              >
                {cat} <span className="ml-1 font-mono text-[10px] opacity-70">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-start gap-4">
          {filtered.map((w) => (
            <div key={w.slug} className="group flex flex-col gap-2">
              {w.render(surface)}
              <div className="flex items-center justify-between px-2 text-[11px] text-zinc-500">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{w.name}</span>
                <div className="flex items-center gap-2">
                  <a href={`/#components/widgets`} onClick={(e) => { e.preventDefault(); window.location.href = `/#ui/${w.slug}` }} className="inline-flex items-center gap-1 hover:text-emerald-500 transition">
                    <Code2 className="h-3 w-3" /> Code
                  </a>
                  <a href={`/docs/${w.slug}`} className="inline-flex items-center gap-1 hover:text-emerald-500 transition">
                    <BookOpen className="h-3 w-3" /> Docs
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
