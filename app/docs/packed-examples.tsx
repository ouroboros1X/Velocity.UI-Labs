"use client"
import type {ReactNode} from "react"
import { ThreeDLetterSwap } from "../../packages/velocity-ui-labs/dist/3d-letter-swap.js"
import { ThreeDTextReveal } from "../../packages/velocity-ui-labs/dist/3d-text-reveal.js"
import { AccessEmpty } from "../../packages/velocity-ui-labs/dist/access-empty.js"
import { AccountAccessCard } from "../../packages/velocity-ui-labs/dist/spectrum-account-access-card.js"
import { ActivityEmpty } from "../../packages/velocity-ui-labs/dist/activity-empty.js"
import { AgentPlan } from "../../packages/velocity-ui-labs/dist/agent-plan.js"
import { AgentSteps } from "../../packages/velocity-ui-labs/dist/agent-steps.js"
import { AIChatCard } from "../../packages/velocity-ui-labs/dist/spectrum-ai-chat-card.js"
import { AlbumRail } from "../../packages/velocity-ui-labs/dist/album-rail.js"
import { AngleDial } from "../../packages/velocity-ui-labs/dist/angle-dial.js"
import { AnimatedBeam } from "../../packages/velocity-ui-labs/dist/animated-beam.js"
import { AnimatedSwitch } from "../../packages/velocity-ui-labs/dist/animated-switch.js"
import { ApiKeyEmpty } from "../../packages/velocity-ui-labs/dist/api-key-empty.js"
import { ApiKeysTable } from "../../packages/velocity-ui-labs/dist/api-keys-table.js"
import { ApprovalCard } from "../../packages/velocity-ui-labs/dist/approval-card.js"
import { DefaultAreaChart } from "../../packages/velocity-ui-labs/dist/block-area.js"
import { AsciiRipple } from "../../packages/velocity-ui-labs/dist/ascii-ripple.js"
import { AskDocsFooter } from "../../packages/velocity-ui-labs/dist/ask-docs-footer.js"
import { AuditLogTable } from "../../packages/velocity-ui-labs/dist/audit-log-table.js"
import { AuraBlob } from "../../packages/velocity-ui-labs/dist/aura-blob.js"
import { AuroraBeam } from "../../packages/velocity-ui-labs/dist/aurora-beam.js"
import { AuroraBlur } from "../../packages/velocity-ui-labs/dist/aurora-blur.js"
import { AutosizeTextarea } from "../../packages/velocity-ui-labs/dist/registry-autosize-textarea.js"
import { AvatarStack } from "../../packages/velocity-ui-labs/dist/avatar-stack.js"
import { AxialBeam } from "../../packages/velocity-ui-labs/dist/axial-beam.js"
import { BannerTiers } from "../../packages/velocity-ui-labs/dist/banner-tiers.js"
import { DefaultBarChart } from "../../packages/velocity-ui-labs/dist/block-bar.js"
import { BeamCard } from "../../packages/velocity-ui-labs/dist/spectrum-beam-card.js"
import { BeamSearch } from "../../packages/velocity-ui-labs/dist/spectrum-beam-search.js"
import { BendGallery } from "../../packages/velocity-ui-labs/dist/bend-gallery.js"
import { BendingMarquee } from "../../packages/velocity-ui-labs/dist/bending-marquee.js"
import { BentoGrid, BentoCard } from "../../packages/velocity-ui-labs/dist/bento-grid.js"
import { BlueprintTiers } from "../../packages/velocity-ui-labs/dist/blueprint-tiers.js"
import { BlurHighlight } from "../../packages/velocity-ui-labs/dist/blur-highlight.js"
import { BoardEmpty } from "../../packages/velocity-ui-labs/dist/board-empty.js"
import { BorderBeam } from "../../packages/velocity-ui-labs/dist/border-beam.js"
import { DefaultCalendarHeatmap } from "../../packages/velocity-ui-labs/dist/block-calendar.js"
import { DefaultCandlestickChart } from "../../packages/velocity-ui-labs/dist/block-candlestick.js"
import { CareersFooter } from "../../packages/velocity-ui-labs/dist/careers-footer.js"
import { CartEmpty } from "../../packages/velocity-ui-labs/dist/cart-empty.js"
import { Cascader } from "../../packages/velocity-ui-labs/dist/cascader.js"
import { ChartEmpty } from "../../packages/velocity-ui-labs/dist/chart-empty.js"
import { ChatEmptyState } from "../../packages/velocity-ui-labs/dist/source-chat-empty-state.js"
import { CheckpointBanner } from "../../packages/velocity-ui-labs/dist/checkpoint-banner.js"
import { ChromaWaves } from "../../packages/velocity-ui-labs/dist/chroma-waves.js"
import { CipherReveal } from "../../packages/velocity-ui-labs/dist/cipher-reveal.js"
import { CircleGallery } from "../../packages/velocity-ui-labs/dist/circle-gallery.js"
import { CircleStack } from "../../packages/velocity-ui-labs/dist/circle-stack.js"
import { CitationSources } from "../../packages/velocity-ui-labs/dist/citation-sources.js"
import { ClickSpark } from "../../packages/velocity-ui-labs/dist/click-spark.js"
import { CodeBlock } from "../../packages/velocity-ui-labs/dist/code-block.js"
import { CodeCompare } from "../../packages/velocity-ui-labs/dist/code-compare.js"
import { DefaultCohortChart } from "../../packages/velocity-ui-labs/dist/block-cohort.js"
import { ColorWheel } from "../../packages/velocity-ui-labs/dist/color-wheel.js"
import { CommandSearch } from "../../packages/velocity-ui-labs/dist/spectrum-command-search.js"
import { DefaultComposedChart } from "../../packages/velocity-ui-labs/dist/block-composed.js"
import { ConfettiCannon } from "../../packages/velocity-ui-labs/dist/confetti-cannon.js"
import { ContactCardFooter } from "../../packages/velocity-ui-labs/dist/contact-card-footer.js"
import { ConversationList } from "../../packages/velocity-ui-labs/dist/conversation-list.js"
import { CursorText } from "../../packages/velocity-ui-labs/dist/cursor-text.js"
import { CustomersTable } from "../../packages/velocity-ui-labs/dist/customers-table.js"
import { DappledLight } from "../../packages/velocity-ui-labs/dist/dappled-light.js"
import { DarkMatrix } from "../../packages/velocity-ui-labs/dist/dark-matrix.js"
import { DefaultChartData } from "../../packages/velocity-ui-labs/dist/block-data.js"
import { DataTable } from "../../packages/velocity-ui-labs/dist/data-table.js"
import { DateTimePicker } from "../../packages/velocity-ui-labs/dist/source-datetime-picker.js"
import { DeploymentsTable } from "../../packages/velocity-ui-labs/dist/deployments-table.js"
import { DefaultDepthChart } from "../../packages/velocity-ui-labs/dist/block-depth.js"
import { DeviceFrame } from "../../packages/velocity-ui-labs/dist/device-frame.js"
import { DiffView } from "../../packages/velocity-ui-labs/dist/diff-view.js"
import { DominoLettering } from "../../packages/velocity-ui-labs/dist/domino-lettering.js"
import { DottedMap } from "../../packages/velocity-ui-labs/dist/dotted-map.js"
import { DualRangeSlider } from "../../packages/velocity-ui-labs/dist/registry-dual-range-slider.js"
import { Eclipse } from "../../packages/velocity-ui-labs/dist/eclipse.js"
import { ElasticLettering } from "../../packages/velocity-ui-labs/dist/elastic-lettering.js"
import { ErrorEmpty } from "../../packages/velocity-ui-labs/dist/error-empty.js"
import { ErrorState } from "../../packages/velocity-ui-labs/dist/error-state.js"
import { EvervaultCard } from "../../packages/velocity-ui-labs/dist/evervault-card.js"
import { FAQTabsCard } from "../../packages/velocity-ui-labs/dist/faq-tabs-card.js"
import { FeatureFlagsTable } from "../../packages/velocity-ui-labs/dist/feature-flags-table.js"
import { FileTree } from "../../packages/velocity-ui-labs/dist/file-tree.js"
import { FilesTable } from "../../packages/velocity-ui-labs/dist/files-table.js"
import { FilterEmpty } from "../../packages/velocity-ui-labs/dist/filter-empty.js"
import { FlamePaths } from "../../packages/velocity-ui-labs/dist/flame-paths.js"
import { FloatingIndicator } from "../../packages/velocity-ui-labs/dist/floating-indicator.js"
import { FloatingLabelInput } from "../../packages/velocity-ui-labs/dist/source-floating-label-input.js"
import { FollowButton } from "../../packages/velocity-ui-labs/dist/follow-button.js"
import { GhostType } from "../../packages/velocity-ui-labs/dist/ghost-type.js"
import { GlassFlow } from "../../packages/velocity-ui-labs/dist/glass-flow.js"
import { GlassKeys } from "../../packages/velocity-ui-labs/dist/glass-keys.js"
import { GlassTiles } from "../../packages/velocity-ui-labs/dist/glass-tiles.js"
import { GlitchText } from "../../packages/velocity-ui-labs/dist/glitch-text.js"
import { GlowingRidges } from "../../packages/velocity-ui-labs/dist/glowing-ridges.js"
import { GlyphLottery } from "../../packages/velocity-ui-labs/dist/glyph-lottery.js"
import { GradientBars } from "../../packages/velocity-ui-labs/dist/gradient-bars.js"
import { GradientTiers } from "../../packages/velocity-ui-labs/dist/gradient-tiers.js"
import { GrainWave } from "../../packages/velocity-ui-labs/dist/grain-wave.js"
import { GravityLetters } from "../../packages/velocity-ui-labs/dist/gravity-letters.js"
import { GuidedTour } from "../../packages/velocity-ui-labs/dist/guided-tour.js"
import { DefaultHistogramChart } from "../../packages/velocity-ui-labs/dist/block-histogram.js"
import { HoldToConfirmButton } from "../../packages/velocity-ui-labs/dist/hold-to-confirm.js"
import { HorizonBloom } from "../../packages/velocity-ui-labs/dist/horizon-bloom.js"
import { IconCloud } from "../../packages/velocity-ui-labs/dist/icon-cloud.js"
import { InboxEmpty } from "../../packages/velocity-ui-labs/dist/inbox-empty.js"
import { DefaultIndicatorChart } from "../../packages/velocity-ui-labs/dist/block-indicators.js"
import { InfiniteScroll } from "../../packages/velocity-ui-labs/dist/source-infinite-scroll.js"
import { InlineEdit } from "../../packages/velocity-ui-labs/dist/inline-edit.js"
import { InsightCards } from "../../packages/velocity-ui-labs/dist/insight-cards.js"
import { IntegrationEmpty } from "../../packages/velocity-ui-labs/dist/integration-empty.js"
import { InteractiveGrid } from "../../packages/velocity-ui-labs/dist/interactive-grid.js"
import { InventoryTable } from "../../packages/velocity-ui-labs/dist/inventory-table.js"
import { InviteEmpty } from "../../packages/velocity-ui-labs/dist/invite-empty.js"
import { InvoicesTable } from "../../packages/velocity-ui-labs/dist/invoices-table.js"
import { KbdCombo } from "../../packages/velocity-ui-labs/dist/kbd-key.js"
import { LeaderboardTable } from "../../packages/velocity-ui-labs/dist/leaderboard-table.js"
import { LightDroplets } from "../../packages/velocity-ui-labs/dist/light-droplets.js"
import { LikeButton } from "../../packages/velocity-ui-labs/dist/like-button.js"
import { DefaultLineChart } from "../../packages/velocity-ui-labs/dist/block-line.js"
import { LinkPreview } from "../../packages/velocity-ui-labs/dist/link-preview.js"
import { LinkSearchFooter } from "../../packages/velocity-ui-labs/dist/link-search-footer.js"
import { LiquidBars } from "../../packages/velocity-ui-labs/dist/liquid-bars.js"
import { LoadingButton } from "../../packages/velocity-ui-labs/dist/registry-loading-button.js"
import { LoadingState } from "../../packages/velocity-ui-labs/dist/loading-state.js"
import { LockedEmpty } from "../../packages/velocity-ui-labs/dist/locked-empty.js"
import { LuminousType } from "../../packages/velocity-ui-labs/dist/luminous-type.js"
import { MagneticButton } from "../../packages/velocity-ui-labs/dist/magnetic-button.js"
import { MaintenanceEmpty } from "../../packages/velocity-ui-labs/dist/maintenance-empty.js"
import { DefaultMarketChart } from "../../packages/velocity-ui-labs/dist/block-market.js"
import { MarketTable } from "../../packages/velocity-ui-labs/dist/market-table.js"
import { Marquee } from "../../packages/velocity-ui-labs/dist/marquee.js"
import { MegaSitemapFooter } from "../../packages/velocity-ui-labs/dist/mega-sitemap-footer.js"
import { MemoryChips } from "../../packages/velocity-ui-labs/dist/memory-chips.js"
import { Mentions } from "../../packages/velocity-ui-labs/dist/mentions.js"
import { MeshLettering } from "../../packages/velocity-ui-labs/dist/mesh-lettering.js"
import { MessageActions } from "../../packages/velocity-ui-labs/dist/source-message-actions.js"
import { MetalButton } from "../../packages/velocity-ui-labs/dist/spectrum-metal-button.js"
import { MetalPromptBar } from "../../packages/velocity-ui-labs/dist/spectrum-metal-prompt-bar.js"
import { MetallicSwirl } from "../../packages/velocity-ui-labs/dist/metallic-swirl.js"
import { MinimalFooter } from "../../packages/velocity-ui-labs/dist/minimal-footer.js"
import { ModelSelector } from "../../packages/velocity-ui-labs/dist/model-selector.js"
import { MomentumSwirl } from "../../packages/velocity-ui-labs/dist/momentum-swirl.js"
import { MorphButton } from "../../packages/velocity-ui-labs/dist/morph-button.js"
import { MorphingDock } from "../../packages/velocity-ui-labs/dist/morphing-dock.js"
import { NavListCard } from "../../packages/velocity-ui-labs/dist/nav-list-card.js"
import { NeonReveal } from "../../packages/velocity-ui-labs/dist/neon-reveal.js"
import { NeuralGridFooter } from "../../packages/velocity-ui-labs/dist/neural-grid-footer.js"
import { NewsletterFooter } from "../../packages/velocity-ui-labs/dist/newsletter-footer.js"
import { NotFoundEmpty } from "../../packages/velocity-ui-labs/dist/not-found-empty.js"
import { NotificationBell } from "../../packages/velocity-ui-labs/dist/notification-bell.js"
import { NotificationEmpty } from "../../packages/velocity-ui-labs/dist/notification-empty.js"
import { OfflineEmpty } from "../../packages/velocity-ui-labs/dist/offline-empty.js"
import { OffsetTiers } from "../../packages/velocity-ui-labs/dist/offset-tiers.js"
import { OrbitalType } from "../../packages/velocity-ui-labs/dist/orbital-type.js"
import { OrbitingCircles } from "../../packages/velocity-ui-labs/dist/orbiting-circles.js"
import { DefaultOrderBook } from "../../packages/velocity-ui-labs/dist/block-order-book.js"
import { OrdersTable } from "../../packages/velocity-ui-labs/dist/orders-table.js"
import { PageFlip } from "../../packages/velocity-ui-labs/dist/page-flip.js"
import { ParticleText } from "../../packages/velocity-ui-labs/dist/particle-text.js"
import { PasswordStrengthInput } from "../../packages/velocity-ui-labs/dist/password-strength.js"
import { PaymentsTable } from "../../packages/velocity-ui-labs/dist/payments-table.js"
import { DefaultPieChart } from "../../packages/velocity-ui-labs/dist/block-pie.js"
import { PolicyFooter } from "../../packages/velocity-ui-labs/dist/policy-footer.js"
import { DefaultPortfolioChart } from "../../packages/velocity-ui-labs/dist/block-portfolio.js"
import { DefaultPriceChart } from "../../packages/velocity-ui-labs/dist/block-price.js"
import { ProgressiveBlur } from "../../packages/velocity-ui-labs/dist/progressive-blur.js"
import { ProjectEmpty } from "../../packages/velocity-ui-labs/dist/project-empty.js"
import { PromptComposer } from "../../packages/velocity-ui-labs/dist/source-prompt-composer.js"
import { QRCode } from "../../packages/velocity-ui-labs/dist/qr-code.js"
import { QuantityStepper } from "../../packages/velocity-ui-labs/dist/quantity-stepper.js"
import { QuotaBanner } from "../../packages/velocity-ui-labs/dist/quota-banner.js"
import { QuotaEmpty } from "../../packages/velocity-ui-labs/dist/quota-empty.js"
import { DefaultRadarChart } from "../../packages/velocity-ui-labs/dist/block-radar.js"
import { RadarSweep } from "../../packages/velocity-ui-labs/dist/radar-sweep.js"
import { DefaultRadialChart } from "../../packages/velocity-ui-labs/dist/block-radial.js"
import { ReactionBar } from "../../packages/velocity-ui-labs/dist/reaction-bar.js"
import { ReasoningTrace } from "../../packages/velocity-ui-labs/dist/reasoning-trace.js"
import { ReceiptTiers } from "../../packages/velocity-ui-labs/dist/receipt-tiers.js"
import { RecentActivity } from "../../packages/velocity-ui-labs/dist/recent-activity.js"
import { RegionPickerFooter } from "../../packages/velocity-ui-labs/dist/region-picker-footer.js"
import { ReleaseFeedFooter } from "../../packages/velocity-ui-labs/dist/release-feed-footer.js"
import { RibbonType } from "../../packages/velocity-ui-labs/dist/ribbon-type.js"
import { RisingInk } from "../../packages/velocity-ui-labs/dist/rising-ink.js"
import { RubberFluid } from "../../packages/velocity-ui-labs/dist/rubber-fluid.js"
import { SalesCtaFooter } from "../../packages/velocity-ui-labs/dist/sales-cta-footer.js"
import { SavedEmpty } from "../../packages/velocity-ui-labs/dist/saved-empty.js"
import { ScheduleEmpty } from "../../packages/velocity-ui-labs/dist/schedule-empty.js"
import { Scheduler } from "../../packages/velocity-ui-labs/dist/scheduler.js"
import { ScratchCard } from "../../packages/velocity-ui-labs/dist/scratch-card.js"
import { ScrollProgress } from "../../packages/velocity-ui-labs/dist/scroll-progress.js"
import { SearchEmpty } from "../../packages/velocity-ui-labs/dist/search-empty.js"
import { SerifTiers } from "../../packages/velocity-ui-labs/dist/serif-tiers.js"
import { ServiceStatusFooter } from "../../packages/velocity-ui-labs/dist/service-status-footer.js"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../../packages/velocity-ui-labs/dist/accordion.js"
import { Alert, AlertTitle, AlertDescription } from "../../packages/velocity-ui-labs/dist/alert.js"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "../../packages/velocity-ui-labs/dist/alert-dialog.js"
import { AspectRatio } from "../../packages/velocity-ui-labs/dist/aspect-ratio.js"
import { Attachment, AttachmentContent, AttachmentTitle } from "../../packages/velocity-ui-labs/dist/attachment.js"
import { Avatar, AvatarFallback } from "../../packages/velocity-ui-labs/dist/avatar.js"
import { Badge } from "../../packages/velocity-ui-labs/dist/badge.js"
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "../../packages/velocity-ui-labs/dist/breadcrumb.js"
import { Bubble, BubbleContent } from "../../packages/velocity-ui-labs/dist/bubble.js"
import { Button } from "../../packages/velocity-ui-labs/dist/button.js"
import { ButtonGroup } from "../../packages/velocity-ui-labs/dist/button-group.js"
import { Calendar } from "../../packages/velocity-ui-labs/dist/calendar.js"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../packages/velocity-ui-labs/dist/card.js"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "../../packages/velocity-ui-labs/dist/carousel.js"
import { ChartContainer } from "../../packages/velocity-ui-labs/dist/chart.js"
import { Checkbox } from "../../packages/velocity-ui-labs/dist/checkbox.js"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "../../packages/velocity-ui-labs/dist/collapsible.js"
import { Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem } from "../../packages/velocity-ui-labs/dist/combobox.js"
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "../../packages/velocity-ui-labs/dist/command.js"
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "../../packages/velocity-ui-labs/dist/context-menu.js"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "../../packages/velocity-ui-labs/dist/dialog.js"
import { DirectionProvider } from "../../packages/velocity-ui-labs/dist/direction.js"
import { Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription } from "../../packages/velocity-ui-labs/dist/drawer.js"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "../../packages/velocity-ui-labs/dist/dropdown-menu.js"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "../../packages/velocity-ui-labs/dist/empty.js"
import { Field, FieldLabel, FieldDescription } from "../../packages/velocity-ui-labs/dist/field.js"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "../../packages/velocity-ui-labs/dist/hover-card.js"
import { Input } from "../../packages/velocity-ui-labs/dist/input.js"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../../packages/velocity-ui-labs/dist/input-group.js"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../../packages/velocity-ui-labs/dist/input-otp.js"
import { Item, ItemContent, ItemTitle, ItemDescription } from "../../packages/velocity-ui-labs/dist/item.js"
import { Kbd } from "../../packages/velocity-ui-labs/dist/kbd.js"
import { Label } from "../../packages/velocity-ui-labs/dist/label.js"
import { Marker, MarkerContent } from "../../packages/velocity-ui-labs/dist/marker.js"
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "../../packages/velocity-ui-labs/dist/menubar.js"
import { Message, MessageContent } from "../../packages/velocity-ui-labs/dist/message.js"
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent } from "../../packages/velocity-ui-labs/dist/message-scroller.js"
import { NativeSelect, NativeSelectOption } from "../../packages/velocity-ui-labs/dist/native-select.js"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuContent, NavigationMenuTrigger } from "../../packages/velocity-ui-labs/dist/navigation-menu.js"
import { Pagination, PaginationContent, PaginationLink, PaginationItem } from "../../packages/velocity-ui-labs/dist/pagination.js"
import { Popover, PopoverTrigger, PopoverContent } from "../../packages/velocity-ui-labs/dist/popover.js"
import { Progress } from "../../packages/velocity-ui-labs/dist/progress.js"
import { RadioGroup, RadioGroupItem } from "../../packages/velocity-ui-labs/dist/radio-group.js"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../../packages/velocity-ui-labs/dist/resizable.js"
import { ScrollArea } from "../../packages/velocity-ui-labs/dist/scroll-area.js"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../packages/velocity-ui-labs/dist/select.js"
import { Separator } from "../../packages/velocity-ui-labs/dist/separator.js"
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "../../packages/velocity-ui-labs/dist/sheet.js"
import { Sidebar, SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "../../packages/velocity-ui-labs/dist/sidebar.js"
import { Skeleton } from "../../packages/velocity-ui-labs/dist/skeleton.js"
import { Slider } from "../../packages/velocity-ui-labs/dist/slider.js"
import { Spinner } from "../../packages/velocity-ui-labs/dist/spinner.js"
import { Switch } from "../../packages/velocity-ui-labs/dist/switch.js"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../packages/velocity-ui-labs/dist/table.js"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../packages/velocity-ui-labs/dist/tabs.js"
import { Textarea } from "../../packages/velocity-ui-labs/dist/textarea.js"
import { Toggle } from "../../packages/velocity-ui-labs/dist/toggle.js"
import { ToggleGroup, ToggleGroupItem } from "../../packages/velocity-ui-labs/dist/toggle-group.js"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "../../packages/velocity-ui-labs/dist/tooltip.js"
import { ShareButton } from "../../packages/velocity-ui-labs/dist/spectrum-share-button.js"
import { ShatterType } from "../../packages/velocity-ui-labs/dist/shatter-type.js"
import { SignalType } from "../../packages/velocity-ui-labs/dist/signal-type.js"
import { SignaturePad } from "../../packages/velocity-ui-labs/dist/signature-pad.js"
import { SkeletonReveal } from "../../packages/velocity-ui-labs/dist/skeleton-reveal.js"
import { SmokeType } from "../../packages/velocity-ui-labs/dist/smoke-type.js"
import { SocialProofFooter } from "../../packages/velocity-ui-labs/dist/social-proof-footer.js"
import { SpectralClouds } from "../../packages/velocity-ui-labs/dist/spectral-clouds.js"
import { SpectralTiles } from "../../packages/velocity-ui-labs/dist/spectral-tiles.js"
import { SpeedingText } from "../../packages/velocity-ui-labs/dist/speeding-text.js"
import { StackTrace } from "../../packages/velocity-ui-labs/dist/stack-trace.js"
import { StaggeredText } from "../../packages/velocity-ui-labs/dist/staggered-text.js"
import { StarRating } from "../../packages/velocity-ui-labs/dist/star-rating.js"
import { DefaultStatCards } from "../../packages/velocity-ui-labs/dist/block-stat-cards.js"
import { StatusTracker } from "../../packages/velocity-ui-labs/dist/status-tracker.js"
import { StickerText } from "../../packages/velocity-ui-labs/dist/sticker-text.js"
import { StickyBanner } from "../../packages/velocity-ui-labs/dist/sticky-banner.js"
import { StippleGradient } from "../../packages/velocity-ui-labs/dist/stipple-gradient.js"
import { StippleType } from "../../packages/velocity-ui-labs/dist/stipple-type.js"
import { StoryPlayer } from "../../packages/velocity-ui-labs/dist/story-player.js"
import { StreamingText } from "../../packages/velocity-ui-labs/dist/streaming-text.js"
import { SubagentCard } from "../../packages/velocity-ui-labs/dist/subagent-card.js"
import { SuggestionBanner } from "../../packages/velocity-ui-labs/dist/suggestion-banner.js"
import { SwipeToDelete } from "../../packages/velocity-ui-labs/dist/swipe-to-delete.js"
import { TableEmpty } from "../../packages/velocity-ui-labs/dist/table-empty.js"
import { TaskCheckbox } from "../../packages/velocity-ui-labs/dist/task-checkbox.js"
import { TaskRows } from "../../packages/velocity-ui-labs/dist/task-rows.js"
import { TeamMembersTable } from "../../packages/velocity-ui-labs/dist/team-members-table.js"
import { TerminalRain } from "../../packages/velocity-ui-labs/dist/terminal-rain.js"
import { TesseraTrail } from "../../packages/velocity-ui-labs/dist/tessera-trail.js"
import { TestResults } from "../../packages/velocity-ui-labs/dist/test-results.js"
import { TextCube } from "../../packages/velocity-ui-labs/dist/text-cube.js"
import { TextMorph } from "../../packages/velocity-ui-labs/dist/text-morph.js"
import { TextStates } from "../../packages/velocity-ui-labs/dist/text-states.js"
import { ThinkingDots } from "../../packages/velocity-ui-labs/dist/thinking-dots.js"
import { TicketsTable } from "../../packages/velocity-ui-labs/dist/tickets-table.js"
import { TiltCard, TiltCardItem } from "../../packages/velocity-ui-labs/dist/tilt-card.js"
import { TokenStreamFooter } from "../../packages/velocity-ui-labs/dist/token-stream-footer.js"
import { ToolChips } from "../../packages/velocity-ui-labs/dist/tool-chips.js"
import { TopPagesTable } from "../../packages/velocity-ui-labs/dist/top-pages-table.js"
import { TransferFundsCard } from "../../packages/velocity-ui-labs/dist/transfer-funds-card.js"
import { TransferList } from "../../packages/velocity-ui-labs/dist/transfer-list.js"
import { TrashEmpty } from "../../packages/velocity-ui-labs/dist/trash-empty.js"
import { TreeNav } from "../../packages/velocity-ui-labs/dist/spectrum-tree-nav.js"
import { TreeSelect } from "../../packages/velocity-ui-labs/dist/tree-select.js"
import { TrustCenterFooter } from "../../packages/velocity-ui-labs/dist/trust-center-footer.js"
import { TypographicWall } from "../../packages/velocity-ui-labs/dist/typographic-wall.js"
import { UndoPill } from "../../packages/velocity-ui-labs/dist/undo-pill.js"
import { UploadEmpty } from "../../packages/velocity-ui-labs/dist/upload-empty.js"
import { UsageMeter } from "../../packages/velocity-ui-labs/dist/source-usage-meter.js"
import { VaporType } from "../../packages/velocity-ui-labs/dist/vapor-type.js"
import { VideoDialog } from "../../packages/velocity-ui-labs/dist/video-dialog.js"
import { VoiceInput } from "../../packages/velocity-ui-labs/dist/voice-input.js"
import { VoiceVisualizer } from "../../packages/velocity-ui-labs/dist/voice-visualizer.js"
import { WaitlistFooter } from "../../packages/velocity-ui-labs/dist/waitlist-footer.js"
import { Watermark } from "../../packages/velocity-ui-labs/dist/watermark.js"
import { WaveLettering } from "../../packages/velocity-ui-labs/dist/wave-lettering.js"
import { WebSearch } from "../../packages/velocity-ui-labs/dist/web-search.js"
import { WebhookEmpty } from "../../packages/velocity-ui-labs/dist/webhook-empty.js"
import { WordmarkSpotlightFooter } from "../../packages/velocity-ui-labs/dist/wordmark-spotlight-footer.js"
import { NeuralWeb } from "../../packages/velocity-ui-labs/dist/neural-web.js"
import { PixelMatrix } from "../../packages/velocity-ui-labs/dist/pixel-matrix.js"
import { WarpTunnel } from "../../packages/velocity-ui-labs/dist/warp-tunnel.js"
import { StarfieldCosmos } from "../../packages/velocity-ui-labs/dist/starfield-cosmos.js"
import { GlyphField } from "../../packages/velocity-ui-labs/dist/glyph-field.js"
import { GlassCoins } from "../../packages/velocity-ui-labs/dist/glass-coins.js"
import { CosmicOrb } from "../../packages/velocity-ui-labs/dist/cosmic-orb.js"
import { PinScreen } from "../../packages/velocity-ui-labs/dist/pin-screen.js"
import { ReceiptPrinter } from "../../packages/velocity-ui-labs/dist/receipt-printer.js"
import { CursorSuite } from "../../packages/velocity-ui-labs/dist/cursor-suite.js"
import { ShaderReveal } from "../../packages/velocity-ui-labs/dist/shader-reveal.js"
import { TracingBeam } from "../../packages/velocity-ui-labs/dist/tracing-beam.js"
import { Globe3D } from "../../packages/velocity-ui-labs/dist/globe-3d.js"
import { AnimatedList } from "../../packages/velocity-ui-labs/dist/animated-list.js"
import { CardStack } from "../../packages/velocity-ui-labs/dist/card-stack.js"
import { CodeMorph } from "../../packages/velocity-ui-labs/dist/code-morph.js"
import { DescriptionsList } from "../../packages/velocity-ui-labs/dist/descriptions-list.js"
import { ResultState } from "../../packages/velocity-ui-labs/dist/result-state.js"
import { SpeedDial } from "../../packages/velocity-ui-labs/dist/speed-dial.js"
import { MasonryGrid } from "../../packages/velocity-ui-labs/dist/masonry-grid.js"
import { TagInput } from "../../packages/velocity-ui-labs/dist/tag-input.js"
import { TextEffects } from "../../packages/velocity-ui-labs/dist/text-effects.js"
import { SpotlightCard } from "../../packages/velocity-ui-labs/dist/spotlight-card.js"
import { InstrumentDial } from "../../packages/velocity-ui-labs/dist/instrument-dial.js"
import { ShimmerButton } from "../../packages/velocity-ui-labs/dist/shimmer-button.js"
import { TweetCard } from "../../packages/velocity-ui-labs/dist/tweet-card.js"
import { BlurFade } from "../../packages/velocity-ui-labs/dist/blur-fade.js"
import { ScrollVelocity } from "../../packages/velocity-ui-labs/dist/scroll-velocity.js"
import { MacbookScroll } from "../../packages/velocity-ui-labs/dist/macbook-scroll.js"
import { HeroParallax } from "../../packages/velocity-ui-labs/dist/hero-parallax.js"
import { TestimonialDeck } from "../../packages/velocity-ui-labs/dist/testimonial-deck.js"
import { StickyScroll } from "../../packages/velocity-ui-labs/dist/sticky-scroll.js"
import { FloatingPillNav } from "../../packages/velocity-ui-labs/dist/floating-pill-nav.js"
import { WordFlipper } from "../../packages/velocity-ui-labs/dist/flip-words.js"
import { CompareSlider } from "../../packages/velocity-ui-labs/dist/compare-slider.js"
import { JsonInput } from "../../packages/velocity-ui-labs/dist/json-input.js"
import { CopyButton } from "../../packages/velocity-ui-labs/dist/copy-button.js"
import { SpoilerReveal } from "../../packages/velocity-ui-labs/dist/spoiler-reveal.js"
import { DotMatrixClock } from "../../packages/velocity-ui-labs/dist/dot-matrix-clock.js"
import { ConstellationGallery } from "../../packages/velocity-ui-labs/dist/constellation-gallery.js"
import { DraggableGrid } from "../../packages/velocity-ui-labs/dist/draggable-grid.js"
import { ElasticReel } from "../../packages/velocity-ui-labs/dist/elastic-reel.js"
import { LumaCards } from "../../packages/velocity-ui-labs/dist/luma-cards.js"
import { ArcList } from "../../packages/velocity-ui-labs/dist/arc-list.js"
import { ParallaxPills } from "../../packages/velocity-ui-labs/dist/parallax-pills.js"
import { PreloaderSuite } from "../../packages/velocity-ui-labs/dist/preloader-suite.js"
import { ElectricBorder } from "../../packages/velocity-ui-labs/dist/electric-border.js"
import { TrueFocus } from "../../packages/velocity-ui-labs/dist/true-focus.js"
import { FallingText } from "../../packages/velocity-ui-labs/dist/falling-text.js"
import { CircularText } from "../../packages/velocity-ui-labs/dist/circular-text.js"
import { PixelTransition } from "../../packages/velocity-ui-labs/dist/pixel-transition.js"
import { NumberFormatter } from "../../packages/velocity-ui-labs/dist/number-formatter.js"
import { LoadingOverlay } from "../../packages/velocity-ui-labs/dist/loading-overlay.js"
import { OverflowList } from "../../packages/velocity-ui-labs/dist/overflow-list.js"
import { PhoneInput } from "../../packages/velocity-ui-labs/dist/phone-input.js"
import { MaskInput } from "../../packages/velocity-ui-labs/dist/mask-input.js"
import { ColorInput } from "../../packages/velocity-ui-labs/dist/color-input.js"
import { ThemeToggler } from "../../packages/velocity-ui-labs/dist/theme-toggler.js"
import { AnchorNav } from "../../packages/velocity-ui-labs/dist/anchor-nav.js"
import { SegmentedTabs } from "../../packages/velocity-ui-labs/dist/segmented-tabs.js"
import { SplitFlap } from "../../packages/velocity-ui-labs/dist/split-flap.js"
import { LiquidGlassCard } from "../../packages/velocity-ui-labs/dist/liquid-glass-card.js"
import { MetallicPaint } from "../../packages/velocity-ui-labs/dist/metallic-paint.js"
import { ScrambledText } from "../../packages/velocity-ui-labs/dist/scrambled-text.js"
import { FuzzyText } from "../../packages/velocity-ui-labs/dist/fuzzy-text.js"
import { ImageTrail } from "../../packages/velocity-ui-labs/dist/image-trail.js"
import { WaterDropButton } from "../../packages/velocity-ui-labs/dist/water-drop-button.js"
import { AsciiArt } from "../../packages/velocity-ui-labs/dist/ascii-art.js"
import { ContributionGraph } from "../../packages/velocity-ui-labs/dist/contribution-graph.js"
import { StatCard } from "../../packages/velocity-ui-labs/dist/stat-card.js"
import { DockMagnify } from "../../packages/velocity-ui-labs/dist/dock-magnify.js"
import { CoolModeBurst } from "../../packages/velocity-ui-labs/dist/cool-mode-burst.js"
import { HighlighterText } from "../../packages/velocity-ui-labs/dist/highlighter-text.js"
import { OtpDeliveredCard } from "../../packages/velocity-ui-labs/dist/otp-delivered-card.js"
import { IncidentTimelineCard } from "../../packages/velocity-ui-labs/dist/incident-timeline-card.js"
import { PixelKeycapRow } from "../../packages/velocity-ui-labs/dist/pixel-keycap-row.js"
import { UsageMeterCard } from "../../packages/velocity-ui-labs/dist/usage-meter-card.js"
import { BentoAnalyticsBlock } from "../../packages/velocity-ui-labs/dist/bento-analytics-block.js"
import { DockerComposeBlock } from "../../packages/velocity-ui-labs/dist/docker-compose-block.js"
import { DnsRecordsBlock } from "../../packages/velocity-ui-labs/dist/dns-records-block.js"
import { KanbanSprintBoard } from "../../packages/velocity-ui-labs/dist/kanban-sprint-board.js"
import { PricingCalculatorBlock } from "../../packages/velocity-ui-labs/dist/pricing-calculator-block.js"
import { CreditCard3D } from "../../packages/velocity-ui-labs/dist/credit-card-3d.js"
import { SpinViewer3D } from "../../packages/velocity-ui-labs/dist/spin-viewer-3d.js"
import { ParticleChart } from "../../packages/velocity-ui-labs/dist/particle-chart.js"
import { AudioPlayerStudio } from "../../packages/velocity-ui-labs/dist/audio-player-studio.js"
import { RichTextToolbar } from "../../packages/velocity-ui-labs/dist/rich-text-toolbar.js"
import { PasswordGateModal } from "../../packages/velocity-ui-labs/dist/password-gate-modal.js"
import { AiModelRouter } from "../../packages/velocity-ui-labs/dist/ai-model-router.js"
import { FileUploadQueue } from "../../packages/velocity-ui-labs/dist/file-upload-queue.js"
import { GraphQLExplorerBlock } from "../../packages/velocity-ui-labs/dist/graphql-explorer-block.js"
import { CheckoutPaymentBlock } from "../../packages/velocity-ui-labs/dist/checkout-payment-block.js"
import { WebhookTesterBlock } from "../../packages/velocity-ui-labs/dist/webhook-tester-block.js"
import { InvoiceBuilderBlock } from "../../packages/velocity-ui-labs/dist/invoice-builder-block.js"
import { MegaMenuHeaderBlock } from "../../packages/velocity-ui-labs/dist/megamenu-header-block.js"
import { NotificationCenterBlock } from "../../packages/velocity-ui-labs/dist/notification-center-block.js"
import { CohortHeatmapBlock } from "../../packages/velocity-ui-labs/dist/cohort-heatmap-block.js"
import { DiffInspectorBlock } from "../../packages/velocity-ui-labs/dist/diff-inspector-block.js"
import { CronScheduleBuilder } from "../../packages/velocity-ui-labs/dist/cron-schedule-builder.js"
import { RegexTesterCard } from "../../packages/velocity-ui-labs/dist/regex-tester-card.js"
import { ProductColorwayCard } from "../../packages/velocity-ui-labs/dist/product-colorway-card.js"
import { HotkeyCheatSheet } from "../../packages/velocity-ui-labs/dist/hotkey-cheat-sheet.js"
import { CurrencyConverterWidget } from "../../packages/velocity-ui-labs/dist/currency-converter-widget.js"
import { ApiKeyGenerator } from "../../packages/velocity-ui-labs/dist/api-key-generator.js"
import { JwtTokenDecoder } from "../../packages/velocity-ui-labs/dist/jwt-token-decoder.js"
import { ScrollDepthTracker } from "../../packages/velocity-ui-labs/dist/scroll-depth-tracker.js"
import { StepperWizardCard } from "../../packages/velocity-ui-labs/dist/stepper-wizard-card.js"
import { ColorContrastChecker } from "../../packages/velocity-ui-labs/dist/color-contrast-checker.js"
import { RatingBreakdownCard } from "../../packages/velocity-ui-labs/dist/rating-breakdown-card.js"
import { CommandPalettePreview } from "../../packages/velocity-ui-labs/dist/command-palette-preview.js"
import { GitBranchBadge } from "../../packages/velocity-ui-labs/dist/git-branch-badge.js"
import { EnvironmentDiffCard } from "../../packages/velocity-ui-labs/dist/environment-diff-card.js"
import { CountdownTimerPill } from "../../packages/velocity-ui-labs/dist/countdown-timer-pill.js"
import { RolePermissionMatrixBlock } from "../../packages/velocity-ui-labs/dist/role-permission-matrix-block.js"
import { SsoConfigureBlock } from "../../packages/velocity-ui-labs/dist/sso-configure-block.js"
import { DeploymentLogsBlock } from "../../packages/velocity-ui-labs/dist/deployment-logs-block.js"
import { TestimonialVideoWallBlock } from "../../packages/velocity-ui-labs/dist/testimonial-video-wall-block.js"
import { BillingUsageForecastBlock } from "../../packages/velocity-ui-labs/dist/billing-usage-forecast-block.js"
import { FeatureFlagRolloutBlock } from "../../packages/velocity-ui-labs/dist/feature-flag-rollout-block.js"
import { ChangelogReleaseFeedBlock } from "../../packages/velocity-ui-labs/dist/changelog-release-feed-block.js"
import { FaqSearchAccordionBlock } from "../../packages/velocity-ui-labs/dist/faq-search-accordion-block.js"
import { TeamDirectoryInviteBlock } from "../../packages/velocity-ui-labs/dist/team-directory-invite-block.js"
import { ApiEndpointPlaygroundBlock } from "../../packages/velocity-ui-labs/dist/api-endpoint-playground-block.js"
import { CartDrawerSummaryBlock } from "../../packages/velocity-ui-labs/dist/cart-drawer-summary-block.js"
import { NewsletterDigestBlock } from "../../packages/velocity-ui-labs/dist/newsletter-digest-block.js"
import { AuditTrailFilterBlock } from "../../packages/velocity-ui-labs/dist/audit-trail-filter-block.js"
import { OnboardingChecklistBlock } from "../../packages/velocity-ui-labs/dist/onboarding-checklist-block.js"
import { PricingTierComparisonBlock } from "../../packages/velocity-ui-labs/dist/pricing-tier-comparison-block.js"
import { SqlQueryPill } from "../../packages/velocity-ui-labs/dist/sql-query-pill.js"
import { TokenUsageMeter } from "../../packages/velocity-ui-labs/dist/token-usage-meter.js"
import { KeyboardShortcutBar } from "../../packages/velocity-ui-labs/dist/keyboard-shortcut-bar.js"
import { PasswordStrengthMeter } from "../../packages/velocity-ui-labs/dist/password-strength-meter.js"
import { OtpCountdownInput } from "../../packages/velocity-ui-labs/dist/otp-countdown-input.js"
import { LatencySparklineCard } from "../../packages/velocity-ui-labs/dist/latency-sparkline-card.js"
import { ReleaseStatusPill } from "../../packages/velocity-ui-labs/dist/release-status-pill.js"
import { FileSizeConverter } from "../../packages/velocity-ui-labs/dist/file-size-converter.js"
import { IpSubnetCalculator } from "../../packages/velocity-ui-labs/dist/ip-subnet-calculator.js"
import { AspectRatioPreviewer } from "../../packages/velocity-ui-labs/dist/aspect-ratio-previewer.js"
import { MarkdownToolbarMini } from "../../packages/velocity-ui-labs/dist/markdown-toolbar-mini.js"
import { ConfettiTriggerButton } from "../../packages/velocity-ui-labs/dist/confetti-trigger-button.js"
import { TimezoneOverlapStrip } from "../../packages/velocity-ui-labs/dist/timezone-overlap-strip.js"
import { ColorPaletteExtractor } from "../../packages/velocity-ui-labs/dist/color-palette-extractor.js"
import { PricingSeatSlider } from "../../packages/velocity-ui-labs/dist/pricing-seat-slider.js"
import { WebhookSignatureBadge } from "../../packages/velocity-ui-labs/dist/webhook-signature-badge.js"
import { StorageBucketCard } from "../../packages/velocity-ui-labs/dist/storage-bucket-card.js"
import { SemverBumpPicker } from "../../packages/velocity-ui-labs/dist/semver-bump-picker.js"
import { GradientAngleDial } from "../../packages/velocity-ui-labs/dist/gradient-angle-dial.js"
import { ReadingTimeBadge } from "../../packages/velocity-ui-labs/dist/reading-time-badge.js"
import { DnsPropagationBadge } from "../../packages/velocity-ui-labs/dist/dns-propagation-badge.js"
import { SplitCtaButton } from "../../packages/velocity-ui-labs/dist/split-cta-button.js"
import { AvatarStatusCard } from "../../packages/velocity-ui-labs/dist/avatar-status-card.js"
import { CachePurgePill } from "../../packages/velocity-ui-labs/dist/cache-purge-pill.js"
import { JsonPathExplorer } from "../../packages/velocity-ui-labs/dist/json-path-explorer.js"
import { MultiTenantOrgSwitcherBlock } from "../../packages/velocity-ui-labs/dist/multi-tenant-org-switcher-block.js"
import { SqlQueryWorkbenchBlock } from "../../packages/velocity-ui-labs/dist/sql-query-workbench-block.js"
import { WebhookReplayInspectorBlock } from "../../packages/velocity-ui-labs/dist/webhook-replay-inspector-block.js"
import { IncidentPostmortemBlock } from "../../packages/velocity-ui-labs/dist/incident-postmortem-block.js"
import { AiPromptLibraryBlock } from "../../packages/velocity-ui-labs/dist/ai-prompt-library-block.js"
import { CustomerNpsSurveyBlock } from "../../packages/velocity-ui-labs/dist/customer-nps-survey-block.js"
import { ReleaseRoadmapKanbanBlock } from "../../packages/velocity-ui-labs/dist/release-roadmap-kanban-block.js"
import { InvoiceHistoryTableBlock } from "../../packages/velocity-ui-labs/dist/invoice-history-table-block.js"
import { CookieConsentPreferencesBlock } from "../../packages/velocity-ui-labs/dist/cookie-consent-preferences-block.js"
import { ApiRateLimitMonitorBlock } from "../../packages/velocity-ui-labs/dist/api-rate-limit-monitor-block.js"
import { EmptySearchRecoveryBlock } from "../../packages/velocity-ui-labs/dist/empty-search-recovery-block.js"
import { TwoFactorSetupBlock } from "../../packages/velocity-ui-labs/dist/two-factor-setup-block.js"
import { FeatureComparisonMatrixBlock } from "../../packages/velocity-ui-labs/dist/feature-comparison-matrix-block.js"
import { SupportTicketTriageBlock } from "../../packages/velocity-ui-labs/dist/support-ticket-triage-block.js"
import { DomainDnsSetupBlock } from "../../packages/velocity-ui-labs/dist/domain-dns-setup-block.js"
import { ExperimentAbResultsBlock } from "../../packages/velocity-ui-labs/dist/experiment-ab-results-block.js"
import { NotificationDigestRulesBlock } from "../../packages/velocity-ui-labs/dist/notification-digest-rules-block.js"
import { OnboardingRolePickerBlock } from "../../packages/velocity-ui-labs/dist/onboarding-role-picker-block.js"
import { RevenueMrrBreakdownBlock } from "../../packages/velocity-ui-labs/dist/revenue-mrr-breakdown-block.js"
import { CodeSnippetTabsBlock } from "../../packages/velocity-ui-labs/dist/code-snippet-tabs-block.js"
import { UsageQuotaUpgradeBlock } from "../../packages/velocity-ui-labs/dist/usage-quota-upgrade-block.js"
import { FooterSitemapNewsletterBlock } from "../../packages/velocity-ui-labs/dist/footer-sitemap-newsletter-block.js"
import { MaintenanceStatusBannerBlock } from "../../packages/velocity-ui-labs/dist/maintenance-status-banner-block.js"
import { DataExportSchedulerBlock } from "../../packages/velocity-ui-labs/dist/data-export-scheduler-block.js"
import { CheckoutUpsellAddonBlock } from "../../packages/velocity-ui-labs/dist/checkout-upsell-addon-block.js"
import { HttpStatusBadge } from "../../packages/velocity-ui-labs/dist/http-status-badge.js"
import { CronNextRuns } from "../../packages/velocity-ui-labs/dist/cron-next-runs.js"
import { JwtExpiryCountdown } from "../../packages/velocity-ui-labs/dist/jwt-expiry-countdown.js"
import { EnvVarMask } from "../../packages/velocity-ui-labs/dist/env-var-mask.js"
import { SemverRangeChecker } from "../../packages/velocity-ui-labs/dist/semver-range-checker.js"
import { PixelGridAvatar } from "../../packages/velocity-ui-labs/dist/pixel-grid-avatar.js"
import { KeyboardChordDetector } from "../../packages/velocity-ui-labs/dist/keyboard-chord-detector.js"
import { MetricDeltaChip } from "../../packages/velocity-ui-labs/dist/metric-delta-chip.js"
import { FileTreeMini } from "../../packages/velocity-ui-labs/dist/file-tree-mini.js"
import { ColorBlindnessPreview } from "../../packages/velocity-ui-labs/dist/color-blindness-preview.js"
import { RateLimitHeaderCard } from "../../packages/velocity-ui-labs/dist/rate-limit-header-card.js"
import { SlugSanitizerInput } from "../../packages/velocity-ui-labs/dist/slug-sanitizer-input.js"
import { CssShadowGenerator } from "../../packages/velocity-ui-labs/dist/css-shadow-generator.js"
import { Base64CodecPill } from "../../packages/velocity-ui-labs/dist/base64-codec-pill.js"
import { ViewportBreakpointPill } from "../../packages/velocity-ui-labs/dist/viewport-breakpoint-pill.js"
import { BillingCyclePill } from "../../packages/velocity-ui-labs/dist/billing-cycle-pill.js"
import { WebhookEventChip } from "../../packages/velocity-ui-labs/dist/webhook-event-chip.js"
import { CopyCommandBar } from "../../packages/velocity-ui-labs/dist/copy-command-bar.js"
import { DateRangePresets } from "../../packages/velocity-ui-labs/dist/date-range-presets.js"
import { StatusUptimeBars } from "../../packages/velocity-ui-labs/dist/status-uptime-bars.js"
import { PrioritySelectorPill } from "../../packages/velocity-ui-labs/dist/priority-selector-pill.js"
import { FontScalePreview } from "../../packages/velocity-ui-labs/dist/font-scale-preview.js"
import { AudioWaveformMini } from "../../packages/velocity-ui-labs/dist/audio-waveform-mini.js"
import { CardFlipReveal } from "../../packages/velocity-ui-labs/dist/card-flip-reveal.js"
import { TagFilterStrip } from "../../packages/velocity-ui-labs/dist/tag-filter-strip.js"
import { FeatureFlagTargetingBlock } from "../../packages/velocity-ui-labs/dist/feature-flag-targeting-block.js"
import { DatabaseMigrationRunnerBlock } from "../../packages/velocity-ui-labs/dist/database-migration-runner-block.js"
import { PaymentMethodVaultBlock } from "../../packages/velocity-ui-labs/dist/payment-method-vault-block.js"
import { SlackIntegrationMapperBlock } from "../../packages/velocity-ui-labs/dist/slack-integration-mapper-block.js"
import { LlmEvalBenchmarkBlock } from "../../packages/velocity-ui-labs/dist/llm-eval-benchmark-block.js"
import { ChangelogSubscribeModalBlock } from "../../packages/velocity-ui-labs/dist/changelog-subscribe-modal-block.js"
import { EmptyApiKeysBlock } from "../../packages/velocity-ui-labs/dist/empty-api-keys-block.js"
import { SeatAllocationDepartmentBlock } from "../../packages/velocity-ui-labs/dist/seat-allocation-department-block.js"
import { LogRetentionPolicyBlock } from "../../packages/velocity-ui-labs/dist/log-retention-policy-block.js"
import { RealtimeVisitorsMapBlock } from "../../packages/velocity-ui-labs/dist/realtime-visitors-map-block.js"
import { OauthAppPermissionsBlock } from "../../packages/velocity-ui-labs/dist/oauth-app-permissions-block.js"
import { ReferralProgramTrackerBlock } from "../../packages/velocity-ui-labs/dist/referral-program-tracker-block.js"
import { GitPullRequestChecksBlock } from "../../packages/velocity-ui-labs/dist/git-pull-request-checks-block.js"
import { WorkspaceDangerZoneBlock } from "../../packages/velocity-ui-labs/dist/workspace-danger-zone-block.js"
import { EmailTemplatePreviewBlock } from "../../packages/velocity-ui-labs/dist/email-template-preview-block.js"
import { CohortRetentionTableBlock } from "../../packages/velocity-ui-labs/dist/cohort-retention-table-block.js"
import { SshKeyManagerBlock } from "../../packages/velocity-ui-labs/dist/ssh-key-manager-block.js"
import { SubscriptionPauseFlowBlock } from "../../packages/velocity-ui-labs/dist/subscription-pause-flow-block.js"
import { AiSystemPromptEditorBlock } from "../../packages/velocity-ui-labs/dist/ai-system-prompt-editor-block.js"
import { FooterTrustBadgesBlock } from "../../packages/velocity-ui-labs/dist/footer-trust-badges-block.js"
import { ErrorBoundaryRecoveryBlock } from "../../packages/velocity-ui-labs/dist/error-boundary-recovery-block.js"
import { FunnelConversionChartBlock } from "../../packages/velocity-ui-labs/dist/funnel-conversion-chart-block.js"
import { IpAllowlistRulesBlock } from "../../packages/velocity-ui-labs/dist/ip-allowlist-rules-block.js"
import { CreditPackTopupBlock } from "../../packages/velocity-ui-labs/dist/credit-pack-topup-block.js"
import { FooterStatusBarBlock } from "../../packages/velocity-ui-labs/dist/footer-status-bar-block.js"
import { HashChecksumPill } from "../../packages/velocity-ui-labs/dist/hash-checksum-pill.js"
import { ToastPositionPicker } from "../../packages/velocity-ui-labs/dist/toast-position-picker.js"
import { RegexFlagToggles } from "../../packages/velocity-ui-labs/dist/regex-flag-toggles.js"
import { CpuMemoryGauge } from "../../packages/velocity-ui-labs/dist/cpu-memory-gauge.js"
import { SkeletonLayoutSwitcher } from "../../packages/velocity-ui-labs/dist/skeleton-layout-switcher.js"
import { BorderRadiusInspector } from "../../packages/velocity-ui-labs/dist/border-radius-inspector.js"
import { LocaleCurrencyPill } from "../../packages/velocity-ui-labs/dist/locale-currency-pill.js"
import { MarkdownBadgePreview } from "../../packages/velocity-ui-labs/dist/markdown-badge-preview.js"
import { CountdownProgressRing } from "../../packages/velocity-ui-labs/dist/countdown-progress-ring.js"
import { ShortcutKeycapPair } from "../../packages/velocity-ui-labs/dist/shortcut-keycap-pair.js"
import { SsoDomainVerificationBlock } from "../../packages/velocity-ui-labs/dist/sso-domain-verification-block.js"
import { AiStreamingResponseBlock } from "../../packages/velocity-ui-labs/dist/ai-streaming-response-block.js"
import { UsageInvoiceEstimatorBlock } from "../../packages/velocity-ui-labs/dist/usage-invoice-estimator-block.js"
import { WebhookSecretRotationBlock } from "../../packages/velocity-ui-labs/dist/webhook-secret-rotation-block.js"
import { AnalyticsKpiSparkgridBlock } from "../../packages/velocity-ui-labs/dist/analytics-kpi-sparkgrid-block.js"
import { FooterChangelogStatusBlock } from "../../packages/velocity-ui-labs/dist/footer-changelog-status-block.js"
import { EmptyWebhooksOnboardingBlock } from "../../packages/velocity-ui-labs/dist/empty-webhooks-onboarding-block.js"
import { PricingFaqSplitBlock } from "../../packages/velocity-ui-labs/dist/pricing-faq-split-block.js"
import { ApiTokenScopesBlock } from "../../packages/velocity-ui-labs/dist/api-token-scopes-block.js"
import { LatencyPercentileChartBlock } from "../../packages/velocity-ui-labs/dist/latency-percentile-chart-block.js"
import { TransferDualList } from "../../packages/velocity-ui-labs/dist/transfer-dual-list.js"
import { PinCodeInput } from "../../packages/velocity-ui-labs/dist/pin-code-input.js"
import { RadialGaugeMeter } from "../../packages/velocity-ui-labs/dist/radial-gauge-meter.js"
import { SparklineStatTile } from "../../packages/velocity-ui-labs/dist/sparkline-stat-tile.js"
import { SpotlightCommandInput } from "../../packages/velocity-ui-labs/dist/spotlight-command-input.js"
import { SegmentedPillControl } from "../../packages/velocity-ui-labs/dist/segmented-pill-control.js"
import { FloatingDockRail } from "../../packages/velocity-ui-labs/dist/floating-dock-rail.js"
import { ConfettiMilestoneCard } from "../../packages/velocity-ui-labs/dist/confetti-milestone-card.js"
import { TypingEffectHeadline } from "../../packages/velocity-ui-labs/dist/typing-effect-headline.js"
import { NumberCounterTicker } from "../../packages/velocity-ui-labs/dist/number-counter-ticker.js"
import { RatingEmojiFeedback } from "../../packages/velocity-ui-labs/dist/rating-emoji-feedback.js"
import { CollapsibleAlertBanner } from "../../packages/velocity-ui-labs/dist/collapsible-alert-banner.js"
import { BreadcrumbOverflowTrail } from "../../packages/velocity-ui-labs/dist/breadcrumb-overflow-trail.js"
import { ChipInputTags } from "../../packages/velocity-ui-labs/dist/chip-input-tags.js"
import { ColorSwatchPicker } from "../../packages/velocity-ui-labs/dist/color-swatch-picker.js"
import { TimelineActivityFeed } from "../../packages/velocity-ui-labs/dist/timeline-activity-feed.js"
import { DrawerSlidePanel } from "../../packages/velocity-ui-labs/dist/drawer-slide-panel.js"
import { PopoverFilterMenu } from "../../packages/velocity-ui-labs/dist/popover-filter-menu.js"
import { CopySnippetInline } from "../../packages/velocity-ui-labs/dist/copy-snippet-inline.js"
import { ProgressStepBar } from "../../packages/velocity-ui-labs/dist/progress-step-bar.js"
import { SkeletonCardGrid } from "../../packages/velocity-ui-labs/dist/skeleton-card-grid.js"
import { ToggleGroupToolbar } from "../../packages/velocity-ui-labs/dist/toggle-group-toolbar.js"
import { AvatarGroupStack } from "../../packages/velocity-ui-labs/dist/avatar-group-stack.js"
import { ImageZoomLoupe } from "../../packages/velocity-ui-labs/dist/image-zoom-loupe.js"
import { KbdShortcutHint } from "../../packages/velocity-ui-labs/dist/kbd-shortcut-hint.js"
import { AccordionFaqCompact } from "../../packages/velocity-ui-labs/dist/accordion-faq-compact.js"
import { SplitPaneResizer } from "../../packages/velocity-ui-labs/dist/split-pane-resizer.js"
import { ScrollToTopFab } from "../../packages/velocity-ui-labs/dist/scroll-to-top-fab.js"
import { StatComparisonCard } from "../../packages/velocity-ui-labs/dist/stat-comparison-card.js"
import { EmptyStateActionCard } from "../../packages/velocity-ui-labs/dist/empty-state-action-card.js"
import { FeatureRolloutScheduleBlock } from "../../packages/velocity-ui-labs/dist/feature-rollout-schedule-block.js"
import { AiRagCitationsBlock } from "../../packages/velocity-ui-labs/dist/ai-rag-citations-block.js"
import { StripeWebhookEventsBlock } from "../../packages/velocity-ui-labs/dist/stripe-webhook-events-block.js"
import { AnnualSavingsCalculatorBlock } from "../../packages/velocity-ui-labs/dist/annual-savings-calculator-block.js"
import { EmptyAnalyticsConnectBlock } from "../../packages/velocity-ui-labs/dist/empty-analytics-connect-block.js"
import { FooterMultiColumnLegalBlock } from "../../packages/velocity-ui-labs/dist/footer-multi-column-legal-block.js"
import { RealtimeErrorBudgetBlock } from "../../packages/velocity-ui-labs/dist/realtime-error-budget-block.js"
import { TeamSsoEnforcerBlock } from "../../packages/velocity-ui-labs/dist/team-sso-enforcer-block.js"
import { UsageTierOverageBlock } from "../../packages/velocity-ui-labs/dist/usage-tier-overage-block.js"
import { DatabaseBackupSnapshotsBlock } from "../../packages/velocity-ui-labs/dist/database-backup-snapshots-block.js"
import { OnboardingChecklistProgressBlock } from "../../packages/velocity-ui-labs/dist/onboarding-checklist-progress-block.js"
import { ApiLatencyHeatmapBlock } from "../../packages/velocity-ui-labs/dist/api-latency-heatmap-block.js"
import { CheckoutCouponAppliedBlock } from "../../packages/velocity-ui-labs/dist/checkout-coupon-applied-block.js"
import { AiModelFallbackChainBlock } from "../../packages/velocity-ui-labs/dist/ai-model-fallback-chain-block.js"
import { FooterSocialNewsletterBlock } from "../../packages/velocity-ui-labs/dist/footer-social-newsletter-block.js"
import { AuditComplianceExportBlock } from "../../packages/velocity-ui-labs/dist/audit-compliance-export-block.js"
import { EmptyIntegrationsHubBlock } from "../../packages/velocity-ui-labs/dist/empty-integrations-hub-block.js"
import { ConversionCohortBarsBlock } from "../../packages/velocity-ui-labs/dist/conversion-cohort-bars-block.js"
import { EnterpriseQuoteRequestBlock } from "../../packages/velocity-ui-labs/dist/enterprise-quote-request-block.js"
import { ReleaseCanaryTrafficBlock } from "../../packages/velocity-ui-labs/dist/release-canary-traffic-block.js"
import { DayAgendaCompact } from "../../packages/velocity-ui-labs/dist/widget-day-agenda-compact.js"
import { UpNextCard } from "../../packages/velocity-ui-labs/dist/widget-up-next-card.js"
import { ScheduleBoard } from "../../packages/velocity-ui-labs/dist/widget-schedule-board.js"
import { MultiDayTimeline } from "../../packages/velocity-ui-labs/dist/widget-multi-day-timeline.js"
import { PomodoroFocus } from "../../packages/velocity-ui-labs/dist/widget-pomodoro-focus.js"
import { TaskChecklist } from "../../packages/velocity-ui-labs/dist/widget-task-checklist.js"
import { HabitStreakMatrix } from "../../packages/velocity-ui-labs/dist/widget-habit-streak-matrix.js"
import { QuickNotePad } from "../../packages/velocity-ui-labs/dist/widget-quick-note-pad.js"
import { MeetingCountdown } from "../../packages/velocity-ui-labs/dist/widget-meeting-countdown.js"
import { DailyGoalsRings } from "../../packages/velocity-ui-labs/dist/widget-daily-goals-rings.js"
import { AnalogStopwatch } from "../../packages/velocity-ui-labs/dist/widget-analog-stopwatch.js"
import { ScrollWheelTimePicker } from "../../packages/velocity-ui-labs/dist/widget-scroll-wheel-time-picker.js"
import { MinimalAnalogClock } from "../../packages/velocity-ui-labs/dist/widget-minimal-analog-clock.js"
import { ClassicAnalogClock } from "../../packages/velocity-ui-labs/dist/widget-classic-analog-clock.js"
import { WorldClockStrip } from "../../packages/velocity-ui-labs/dist/widget-world-clock-strip.js"
import { FlipDigitalClock } from "../../packages/velocity-ui-labs/dist/widget-flip-digital-clock.js"
import { IntervalTimer } from "../../packages/velocity-ui-labs/dist/widget-interval-timer.js"
import { EventCountdownTile } from "../../packages/velocity-ui-labs/dist/widget-event-countdown-tile.js"
import { MinimalDateTile } from "../../packages/velocity-ui-labs/dist/widget-minimal-date-tile.js"
import { MiniMonthCalendar } from "../../packages/velocity-ui-labs/dist/widget-mini-month-calendar.js"
import { SplitDateCalendar } from "../../packages/velocity-ui-labs/dist/widget-split-date-calendar.js"
import { WeekStripAgenda } from "../../packages/velocity-ui-labs/dist/widget-week-strip-agenda.js"
import { PriceAvailabilityCalendar } from "../../packages/velocity-ui-labs/dist/widget-price-availability-calendar.js"
import { DateRangePickerWidget } from "../../packages/velocity-ui-labs/dist/widget-date-range-picker-widget.js"
import { YearProgressTile } from "../../packages/velocity-ui-labs/dist/widget-year-progress-tile.js"
import { DualLineTrafficCard } from "../../packages/velocity-ui-labs/dist/widget-dual-line-traffic-card.js"
import { TrafficSourcePie } from "../../packages/velocity-ui-labs/dist/widget-traffic-source-pie.js"
import { SiteMetricsSparkline } from "../../packages/velocity-ui-labs/dist/widget-site-metrics-sparkline.js"
import { RealtimeVisitorsCounter } from "../../packages/velocity-ui-labs/dist/widget-realtime-visitors-counter.js"
import { ConversionFunnelWidget } from "../../packages/velocity-ui-labs/dist/widget-conversion-funnel-widget.js"
import { RevenueMrrTile } from "../../packages/velocity-ui-labs/dist/widget-revenue-mrr-tile.js"
import { ServerUptimeBars } from "../../packages/velocity-ui-labs/dist/widget-server-uptime-bars.js"
import { StorageQuotaBar } from "../../packages/velocity-ui-labs/dist/widget-storage-quota-bar.js"
import { DeploymentStatusCard } from "../../packages/velocity-ui-labs/dist/widget-deployment-status-card.js"
import { GithubContributionMini } from "../../packages/velocity-ui-labs/dist/widget-github-contribution-mini.js"
import { CiPipelineStatus } from "../../packages/velocity-ui-labs/dist/widget-ci-pipeline-status.js"
import { ApiLatencyMonitor } from "../../packages/velocity-ui-labs/dist/widget-api-latency-monitor.js"
import { NpmDownloadsTile } from "../../packages/velocity-ui-labs/dist/widget-npm-downloads-tile.js"
import { PullRequestQueue } from "../../packages/velocity-ui-labs/dist/widget-pull-request-queue.js"
import { EnvStatusSwitcher } from "../../packages/velocity-ui-labs/dist/widget-env-status-switcher.js"
import { StockTickerCard } from "../../packages/velocity-ui-labs/dist/widget-stock-ticker-card.js"
import { PortfolioWatchlist } from "../../packages/velocity-ui-labs/dist/widget-portfolio-watchlist.js"
import { MonthlyBudgetDonut } from "../../packages/velocity-ui-labs/dist/widget-monthly-budget-donut.js"
import { QuickCurrencyConverter } from "../../packages/velocity-ui-labs/dist/widget-quick-currency-converter.js"
import { InvoiceSummaryTile } from "../../packages/velocity-ui-labs/dist/widget-invoice-summary-tile.js"
import { SubscriptionRenewalCard } from "../../packages/velocity-ui-labs/dist/widget-subscription-renewal-card.js"
import { OrderTrackerMini } from "../../packages/velocity-ui-labs/dist/widget-order-tracker-mini.js"
import { CurrentWeatherTile } from "../../packages/velocity-ui-labs/dist/widget-current-weather-tile.js"
import { HourlyWeatherStrip } from "../../packages/velocity-ui-labs/dist/widget-hourly-weather-strip.js"
import { FiveDayForecast } from "../../packages/velocity-ui-labs/dist/widget-five-day-forecast.js"
import { AirQualityIndex } from "../../packages/velocity-ui-labs/dist/widget-air-quality-index.js"
import { SunArcTracker } from "../../packages/velocity-ui-labs/dist/widget-sun-arc-tracker.js"
import { NowPlayingCompact } from "../../packages/velocity-ui-labs/dist/widget-now-playing-compact.js"
import { AudioVisualizerTile } from "../../packages/velocity-ui-labs/dist/widget-audio-visualizer-tile.js"
import { PodcastPlayerCard } from "../../packages/velocity-ui-labs/dist/widget-podcast-player-card.js"
import { VolumeEqControl } from "../../packages/velocity-ui-labs/dist/widget-volume-eq-control.js"
import { PlaylistQueueWidget } from "../../packages/velocity-ui-labs/dist/widget-playlist-queue-widget.js"
import { StepCounterRing } from "../../packages/velocity-ui-labs/dist/widget-step-counter-ring.js"
import { SleepStagesBar } from "../../packages/velocity-ui-labs/dist/widget-sleep-stages-bar.js"
import { WaterIntakeTracker } from "../../packages/velocity-ui-labs/dist/widget-water-intake-tracker.js"
import { HeartRatePulse } from "../../packages/velocity-ui-labs/dist/widget-heart-rate-pulse.js"
import { BreathingPacer } from "../../packages/velocity-ui-labs/dist/widget-breathing-pacer.js"
import { TeamPresenceCard } from "../../packages/velocity-ui-labs/dist/widget-team-presence-card.js"
import { NotificationsDigest } from "../../packages/velocity-ui-labs/dist/widget-notifications-digest.js"
import { QuickPollWidget } from "../../packages/velocity-ui-labs/dist/widget-quick-poll-widget.js"
import { ProfileStatsTile } from "../../packages/velocity-ui-labs/dist/widget-profile-stats-tile.js"
import { AiTokenUsage } from "../../packages/velocity-ui-labs/dist/widget-ai-token-usage.js"
import { QuickAiPromptTile } from "../../packages/velocity-ui-labs/dist/widget-quick-ai-prompt-tile.js"
import { SystemResourcesGauges } from "../../packages/velocity-ui-labs/dist/widget-system-resources-gauges.js"
import { BatteryDevicesTile } from "../../packages/velocity-ui-labs/dist/widget-battery-devices-tile.js"
import { ThermostatDial } from "../../packages/velocity-ui-labs/dist/widget-thermostat-dial.js"
import { SmartLightDimmer } from "../../packages/velocity-ui-labs/dist/widget-smart-light-dimmer.js"
import { HomeSecurityTile } from "../../packages/velocity-ui-labs/dist/widget-home-security-tile.js"
import { EnergyConsumptionCard } from "../../packages/velocity-ui-labs/dist/widget-energy-consumption-card.js"
import { RoomClimateGrid } from "../../packages/velocity-ui-labs/dist/widget-room-climate-grid.js"
import { SmartPlugScenes } from "../../packages/velocity-ui-labs/dist/widget-smart-plug-scenes.js"
import { FlightBoardingTile } from "../../packages/velocity-ui-labs/dist/widget-flight-boarding-tile.js"
import { CommuteEtaCard } from "../../packages/velocity-ui-labs/dist/widget-commute-eta-card.js"
import { TripCountdownBanner } from "../../packages/velocity-ui-labs/dist/widget-trip-countdown-banner.js"
import { CurrencyTravelWallet } from "../../packages/velocity-ui-labs/dist/widget-currency-travel-wallet.js"
import { HotelCheckinCard } from "../../packages/velocity-ui-labs/dist/widget-hotel-checkin-card.js"
import { DistanceCompassTile } from "../../packages/velocity-ui-labs/dist/widget-distance-compass-tile.js"
import { ColorPaletteWidget } from "../../packages/velocity-ui-labs/dist/widget-color-palette-widget.js"
import { ContrastCheckerTile } from "../../packages/velocity-ui-labs/dist/widget-contrast-checker-tile.js"
import { TypographyScaleCard } from "../../packages/velocity-ui-labs/dist/widget-typography-scale-card.js"
import { CssShadowLab } from "../../packages/velocity-ui-labs/dist/widget-css-shadow-lab.js"
import { AspectRatioCalc } from "../../packages/velocity-ui-labs/dist/widget-aspect-ratio-calc.js"
import { CreatorRevenueCard } from "../../packages/velocity-ui-labs/dist/widget-creator-revenue-card.js"
import { LiveMatchScoreboard } from "../../packages/velocity-ui-labs/dist/widget-live-match-scoreboard.js"
import { EsportsSeriesTracker } from "../../packages/velocity-ui-labs/dist/widget-esports-series-tracker.js"
import { PlayerKdStats } from "../../packages/velocity-ui-labs/dist/widget-player-kd-stats.js"
import { ServerPingGrid } from "../../packages/velocity-ui-labs/dist/widget-server-ping-grid.js"
import { XpLevelProgress } from "../../packages/velocity-ui-labs/dist/widget-xp-level-progress.js"
import { TournamentBracketMini } from "../../packages/velocity-ui-labs/dist/widget-tournament-bracket-mini.js"
import { SupportTicketQueue } from "../../packages/velocity-ui-labs/dist/widget-support-ticket-queue.js"
import { NpsScoreGauge } from "../../packages/velocity-ui-labs/dist/widget-nps-score-gauge.js"
import { FeatureFlagToggles } from "../../packages/velocity-ui-labs/dist/widget-feature-flag-toggles.js"
import { WebhookDeliveryLog } from "../../packages/velocity-ui-labs/dist/widget-webhook-delivery-log.js"
import { ActiveSessionsMap } from "../../packages/velocity-ui-labs/dist/widget-active-sessions-map.js"
import { ChangelogReleaseTile } from "../../packages/velocity-ui-labs/dist/widget-changelog-release-tile.js"
import { FlashSaleCountdown } from "../../packages/velocity-ui-labs/dist/widget-flash-sale-countdown.js"
import { CartSummaryMini } from "../../packages/velocity-ui-labs/dist/widget-cart-summary-mini.js"
import { ProductRatingBreakdown } from "../../packages/velocity-ui-labs/dist/widget-product-rating-breakdown.js"
import { InventoryStockAlert } from "../../packages/velocity-ui-labs/dist/widget-inventory-stock-alert.js"
import { LiveOrdersTicker } from "../../packages/velocity-ui-labs/dist/widget-live-orders-ticker.js"
import { ReturnRateGauge } from "../../packages/velocity-ui-labs/dist/widget-return-rate-gauge.js"
import { CouponRedemptionCard } from "../../packages/velocity-ui-labs/dist/widget-coupon-redemption-card.js"
import { FlashcardFlipTile } from "../../packages/velocity-ui-labs/dist/widget-flashcard-flip-tile.js"
import { ExamCountdownCard } from "../../packages/velocity-ui-labs/dist/widget-exam-countdown-card.js"
import { CourseProgressTracker } from "../../packages/velocity-ui-labs/dist/widget-course-progress-tracker.js"
import { StudyStreakFlame } from "../../packages/velocity-ui-labs/dist/widget-study-streak-flame.js"
import { ReadingTimeTracker } from "../../packages/velocity-ui-labs/dist/widget-reading-time-tracker.js"
import { GpaGradeCalculator } from "../../packages/velocity-ui-labs/dist/widget-gpa-grade-calculator.js"
import { Totp2faCodeTile } from "../../packages/velocity-ui-labs/dist/widget-totp-2fa-code-tile.js"
import { PasswordStrengthLab } from "../../packages/velocity-ui-labs/dist/widget-password-strength-lab.js"
import { VpnTunnelSwitch } from "../../packages/velocity-ui-labs/dist/widget-vpn-tunnel-switch.js"
import { ActiveApiKeysCard } from "../../packages/velocity-ui-labs/dist/widget-active-api-keys-card.js"
import { ThreatShieldCounter } from "../../packages/velocity-ui-labs/dist/widget-threat-shield-counter.js"
import { SessionAuditLog } from "../../packages/velocity-ui-labs/dist/widget-session-audit-log.js"
import { DbQueryLatencyCard } from "../../packages/velocity-ui-labs/dist/widget-db-query-latency-card.js"
import { RedisCacheHitRing } from "../../packages/velocity-ui-labs/dist/widget-redis-cache-hit-ring.js"
import { DockerContainersTile } from "../../packages/velocity-ui-labs/dist/widget-docker-containers-tile.js"
import { CloudSpendMeter } from "../../packages/velocity-ui-labs/dist/widget-cloud-spend-meter.js"
import { CronJobScheduler } from "../../packages/velocity-ui-labs/dist/widget-cron-job-scheduler.js"
import { EdgeRegionStatus } from "../../packages/velocity-ui-labs/dist/widget-edge-region-status.js"
import { LogStreamMini } from "../../packages/velocity-ui-labs/dist/widget-log-stream-mini.js"
import { WordCountGoalRing } from "../../packages/velocity-ui-labs/dist/widget-word-count-goal-ring.js"
import { NewsletterGrowthCard } from "../../packages/velocity-ui-labs/dist/widget-newsletter-growth-card.js"
import { SocialPostScheduler } from "../../packages/velocity-ui-labs/dist/widget-social-post-scheduler.js"
import { MarkdownLivePreview } from "../../packages/velocity-ui-labs/dist/widget-markdown-live-preview.js"
import { SeoHealthScore } from "../../packages/velocity-ui-labs/dist/widget-seo-health-score.js"
import { BookmarkVaultTile } from "../../packages/velocity-ui-labs/dist/widget-bookmark-vault-tile.js"
import { EvBatteryRangeCard } from "../../packages/velocity-ui-labs/dist/widget-ev-battery-range-card.js"
import { TirePressureGrid } from "../../packages/velocity-ui-labs/dist/widget-tire-pressure-grid.js"
import { TripOdometerTile } from "../../packages/velocity-ui-labs/dist/widget-trip-odometer-tile.js"
import { VehicleClimateRemote } from "../../packages/velocity-ui-labs/dist/widget-vehicle-climate-remote.js"
import { ChargingCostSummary } from "../../packages/velocity-ui-labs/dist/widget-charging-cost-summary.js"
import { SpeedometerArcGauge } from "../../packages/velocity-ui-labs/dist/widget-speedometer-arc-gauge.js"
import { CaffeineIntakeTracker } from "../../packages/velocity-ui-labs/dist/widget-caffeine-intake-tracker.js"
import { MacroNutritionRings } from "../../packages/velocity-ui-labs/dist/widget-macro-nutrition-rings.js"
import { PourOverBrewTimer } from "../../packages/velocity-ui-labs/dist/widget-pour-over-brew-timer.js"
import { MoodJournalCheckin } from "../../packages/velocity-ui-labs/dist/widget-mood-journal-checkin.js"
import { PlantWateringReminder } from "../../packages/velocity-ui-labs/dist/widget-plant-watering-reminder.js"
import { FastingWindowRing } from "../../packages/velocity-ui-labs/dist/widget-fasting-window-ring.js"
import { MiniCalculatorTile } from "../../packages/velocity-ui-labs/dist/widget-mini-calculator-tile.js"
import { UnitConverterMini } from "../../packages/velocity-ui-labs/dist/widget-unit-converter-mini.js"
import { DiceCoinRandomizer } from "../../packages/velocity-ui-labs/dist/widget-dice-coin-randomizer.js"
import { QrCodeGeneratorTile } from "../../packages/velocity-ui-labs/dist/widget-qr-code-generator-tile.js"
import { WhiteNoiseMixer } from "../../packages/velocity-ui-labs/dist/widget-white-noise-mixer.js"
import { KeyboardShortcutDeck } from "../../packages/velocity-ui-labs/dist/widget-keyboard-shortcut-deck.js"
import { Interactive3DGlobe } from "../../packages/velocity-ui-labs/dist/widget-interactive-3d-globe.js"
import { ThreeDServerRackTower } from "../../packages/velocity-ui-labs/dist/widget-3d-server-rack-tower.js"
import { ThreeDEdgeLatencyRadar } from "../../packages/velocity-ui-labs/dist/widget-3d-edge-latency-radar.js"
import { ThreeDFlightPathGlobe } from "../../packages/velocity-ui-labs/dist/widget-3d-flight-path-globe.js"
import { ThreeDTerrainElevationTile } from "../../packages/velocity-ui-labs/dist/widget-3d-terrain-elevation-tile.js"
import { ThreeDCompassGyroSphere } from "../../packages/velocity-ui-labs/dist/widget-3d-compass-gyro-sphere.js"
import { ThreeDBarChartBento } from "../../packages/velocity-ui-labs/dist/widget-3d-bar-chart-bento.js"
import { ThreeDDonutAllocation } from "../../packages/velocity-ui-labs/dist/widget-3d-donut-allocation.js"
import { ThreeDCryptoCoinVault } from "../../packages/velocity-ui-labs/dist/widget-3d-crypto-coin-vault.js"
import { ThreeDCreditCardTilt } from "../../packages/velocity-ui-labs/dist/widget-3d-credit-card-tilt.js"
import { ThreeDWaveRevenueRibbon } from "../../packages/velocity-ui-labs/dist/widget-3d-wave-revenue-ribbon.js"
import { ThreeDPortfolioCubes } from "../../packages/velocity-ui-labs/dist/widget-3d-portfolio-cubes.js"
import { ThreeDGlassAnalogClock } from "../../packages/velocity-ui-labs/dist/widget-3d-glass-analog-clock.js"
import { ThreeDWeatherSunCloud } from "../../packages/velocity-ui-labs/dist/widget-3d-weather-sun-cloud.js"
import { ThreeDHourglassTimer } from "../../packages/velocity-ui-labs/dist/widget-3d-hourglass-timer.js"
import { ThreeDLunarPhaseOrb } from "../../packages/velocity-ui-labs/dist/widget-3d-lunar-phase-orb.js"
import { ThreeDSolarSystemMini } from "../../packages/velocity-ui-labs/dist/widget-3d-solar-system-mini.js"
import { ThreeDFloatingCalendarBlock } from "../../packages/velocity-ui-labs/dist/widget-3d-floating-calendar-block.js"
import { ThreeDAiVoiceOrb } from "../../packages/velocity-ui-labs/dist/widget-3d-ai-voice-orb.js"
import { ThreeDAudioSpectrumRing } from "../../packages/velocity-ui-labs/dist/widget-3d-audio-spectrum-ring.js"
import { ThreeDNeuralNodeCluster } from "../../packages/velocity-ui-labs/dist/widget-3d-neural-node-cluster.js"
import { ThreeDVinylRecordPlayer } from "../../packages/velocity-ui-labs/dist/widget-3d-vinyl-record-player.js"
import { ThreeDLiquidMetalBlob } from "../../packages/velocity-ui-labs/dist/widget-3d-liquid-metal-blob.js"
import { ThreeDHologramAssistantBadge } from "../../packages/velocity-ui-labs/dist/widget-3d-hologram-assistant-badge.js"
import { ThreeDMechanicalKeycap } from "../../packages/velocity-ui-labs/dist/widget-3d-mechanical-keycap.js"
import { ThreeDPhysicsDiceRoller } from "../../packages/velocity-ui-labs/dist/widget-3d-physics-dice-roller.js"
import { ThreeDRubiksMiniCube } from "../../packages/velocity-ui-labs/dist/widget-3d-rubiks-mini-cube.js"
import { ThreeDBatteryCapsule } from "../../packages/velocity-ui-labs/dist/widget-3d-battery-capsule.js"
import { ThreeDCpuChipDie } from "../../packages/velocity-ui-labs/dist/widget-3d-cpu-chip-die.js"
import { ThreeDJoystickController } from "../../packages/velocity-ui-labs/dist/widget-3d-joystick-controller.js"
import { ThreeDSneakerTurntable } from "../../packages/velocity-ui-labs/dist/widget-3d-sneaker-turntable.js"
import { ThreeDProductBoxUnbox } from "../../packages/velocity-ui-labs/dist/widget-3d-product-box-unbox.js"
import { ThreeDPerfumeGlassBottle } from "../../packages/velocity-ui-labs/dist/widget-3d-perfume-glass-bottle.js"
import { ThreeDSmartwatchShowcase } from "../../packages/velocity-ui-labs/dist/widget-3d-smartwatch-showcase.js"
import { ThreeDGiftCardPrism } from "../../packages/velocity-ui-labs/dist/widget-3d-gift-card-prism.js"
import { ThreeDBadgePassLanyard } from "../../packages/velocity-ui-labs/dist/widget-3d-badge-pass-lanyard.js"
import { ThreeDDnaDoubleHelix } from "../../packages/velocity-ui-labs/dist/widget-3d-dna-double-helix.js"
import { ThreeDAtomOrbitalModel } from "../../packages/velocity-ui-labs/dist/widget-3d-atom-orbital-model.js"
import { ThreeDBlackHoleAccretion } from "../../packages/velocity-ui-labs/dist/widget-3d-black-hole-accretion.js"
import { ThreeDSatelliteOrbitTracker } from "../../packages/velocity-ui-labs/dist/widget-3d-satellite-orbit-tracker.js"
import { ThreeDMoleculeViewer } from "../../packages/velocity-ui-labs/dist/widget-3d-molecule-viewer.js"
import { ThreeDHeartPulseMesh } from "../../packages/velocity-ui-labs/dist/widget-3d-heart-pulse-mesh.js"
import { ThreeDIsometricRoomCutaway } from "../../packages/velocity-ui-labs/dist/widget-3d-isometric-room-cutaway.js"
import { ThreeDFloorplanHeatmap } from "../../packages/velocity-ui-labs/dist/widget-3d-floorplan-heatmap.js"
import { ThreeDSolarRoofPanel } from "../../packages/velocity-ui-labs/dist/widget-3d-solar-roof-panel.js"
import { ThreeDSmartThermostatPuck } from "../../packages/velocity-ui-labs/dist/widget-3d-smart-thermostat-puck.js"
import { ThreeDWindTurbineTile } from "../../packages/velocity-ui-labs/dist/widget-3d-wind-turbine-tile.js"
import { ThreeDEvChargingPillar } from "../../packages/velocity-ui-labs/dist/widget-3d-ev-charging-pillar.js"
import { ThreeDGitBranchTree } from "../../packages/velocity-ui-labs/dist/widget-3d-git-branch-tree.js"
import { ThreeDEncryptionPadlock } from "../../packages/velocity-ui-labs/dist/widget-3d-encryption-padlock.js"
import { ThreeDDatabaseCylinderStack } from "../../packages/velocity-ui-labs/dist/widget-3d-database-cylinder-stack.js"
import { ThreeDApiPacketPipeline } from "../../packages/velocity-ui-labs/dist/widget-3d-api-packet-pipeline.js"
import { ThreeDDockerContainerCubes } from "../../packages/velocity-ui-labs/dist/widget-3d-docker-container-cubes.js"
import { ThreeDTerminalHologramCube } from "../../packages/velocity-ui-labs/dist/widget-3d-terminal-hologram-cube.js"
import { ThreeDKineticNewtonCradle } from "../../packages/velocity-ui-labs/dist/widget-3d-kinetic-newton-cradle.js"
import { ThreeDKaleidoscopeCrystal } from "../../packages/velocity-ui-labs/dist/widget-3d-kaleidoscope-crystal.js"
import { ThreeDMagneticPinBoard } from "../../packages/velocity-ui-labs/dist/widget-3d-magnetic-pin-board.js"
import { ThreeDOrigamiPaperPlane } from "../../packages/velocity-ui-labs/dist/widget-3d-origami-paper-plane.js"
import { ThreeDFidgetSpinnerBearing } from "../../packages/velocity-ui-labs/dist/widget-3d-fidget-spinner-bearing.js"
import { ThreeDLavaLampCapsule } from "../../packages/velocity-ui-labs/dist/widget-3d-lava-lamp-capsule.js"
export const packedExamples:Record<string,()=>ReactNode>={
"3d-letter-swap":()=>(<ThreeDLetterSwap text="Turn each letter" direction="top" />),
"3d-text-reveal":()=>(<ThreeDTextReveal items={["Explore", "The Future"]} scrollDistance="300vh" />),
"access-empty":()=>(<AccessEmpty />),
"account-access-card":()=>(<AccountAccessCard />),
"activity-empty":()=>(<ActivityEmpty />),
"agent-plan":()=>(<AgentPlan steps={[{id: "review", title: "Review changes"}]} onRun={() => {}} />),
"agent-steps":()=>(<AgentSteps steps={[]} />),
"ai-chat-card":()=>(<AIChatCard />),
"album-rail":()=>(<AlbumRail items={[{src:"/cover.jpg",alt:"Album cover",title:"A title"}]} vinyl draggable controls />),
"angle-dial":()=>(<AngleDial defaultValue={90} label="Rotation" />),
"animated-beam":()=>(<AnimatedBeam containerRef={{ current: null }} fromRef={{ current: null }} toRef={{ current: null }} />),
"animated-switch":()=>(<AnimatedSwitch label="Notifications" />),
"api-key-empty":()=>(<ApiKeyEmpty />),
"api-keys-table":()=>(<ApiKeysTable />),
"approval-card":()=>(<ApprovalCard title="Review request" onDecide={() => {}} />),
"area":()=>(<DefaultAreaChart />),
"ascii-ripple":()=>(<AsciiRipple text="Waves carry every letter ·" />),
"ask-docs-footer":()=>(<AskDocsFooter brand="Northstar" answer="Find setup instructions in the guide." />),
"audit-log-table":()=>(<AuditLogTable />),
"aura-blob":()=>(<AuraBlob colors={["#ff5c8a", "#926bff"]} layers={5} enableCursorMorph breathe metallic={.4} />),
"aurora-beam":()=>(<AuroraBeam colors={["#ff55b8", "#8b5cf6", "#45e3e8"]} sheets={6} rays={0.65} />),
"aurora-blur":()=>(<AuroraBlur layers={[{color:"#18c88c",speed:1.2,intensity:.56}]} cursorInteraction />),
"autosize-textarea":()=>(<AutosizeTextarea placeholder="Write a note" />),
"avatar-stack":()=>(<AvatarStack items={[{name: "Ada Lee"}, {name: "Sam Patel"}]} />),
"axial-beam":()=>(<AxialBeam mode="fan" rays={12} spread={38} interactive />),
"banner-tiers":()=>(<BannerTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"bar":()=>(<DefaultBarChart />),
"beam-card":()=>(<BeamCard>Project overview</BeamCard>),
"beam-search":()=>(<BeamSearch />),
"bend-gallery":()=>(<BendGallery images={["/photo-a.jpg", "/photo-b.jpg"]} bendAngle={64} depth={260} />),
"bending-marquee":()=>(<BendingMarquee items={["Design", "Motion", "Clarity"]} pauseOnHover />),
"bento-grid":()=>(<BentoGrid columns={3}><BentoCard title="Registry" description="Typed component sources." /></BentoGrid>),
"blueprint-tiers":()=>(<BlueprintTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"blur-highlight":()=>(<BlurHighlight highlightedBits={["clear decisions"]}>We help teams make clear decisions.</BlurHighlight>),
"board-empty":()=>(<BoardEmpty />),
"border-beam":()=>(<div className="relative overflow-hidden rounded-xl border p-4"><BorderBeam duration={5} />Card</div>),
"calendar":()=>(<DefaultCalendarHeatmap />),
"candlestick":()=>(<DefaultCandlestickChart />),
"careers-footer":()=>(<CareersFooter brand="Northstar" roles={[]} />),
"cart-empty":()=>(<CartEmpty />),
"cascader":()=>(<Cascader options={[{value:"us",label:"US",children:[{value:"nyc",label:"New York"}]}]} />),
"chart-empty":()=>(<ChartEmpty />),
"chat-empty-state":()=>(<ChatEmptyState />),
"checkpoint-banner":()=>(<CheckpointBanner label="Saved snapshot" timestamp="2m ago" filesChanged={3} />),
"chroma-waves":()=>(<ChromaWaves mode="loops" loopColors={["#5227ff", "#ff9ffc"]} ringCount={8} />),
"cipher-reveal":()=>(<CipherReveal text="Ideas into reality" trigger="mount" />),
"circle-gallery":()=>(<CircleGallery images={[{src:"/cover-a.jpg",title:"Cover A",subtitle:"A short caption"},{src:"/cover-b.jpg",title:"Cover B"}]} controls captions snapToItem autoplay="step" />),
"circle-stack":()=>(<CircleStack items={[{image:"/disc-a.jpg",alt:"First disc"},{image:"/disc-b.jpg",alt:"Second disc"}]} interval={4000} tilt={58} />),
"citation-sources":()=>(<CitationSources text="See the guide." citations={[]} />),
"click-spark":()=>(<ClickSpark sparkCount={10}>Save</ClickSpark>),
"code-block":()=>(<CodeBlock code="const total = 3" language="ts" />),
"code-compare":()=>(<CodeCompare beforeCode="const a = 1" afterCode="const a = 2" />),
"cohort":()=>(<DefaultCohortChart />),
"color-wheel":()=>(<ColorWheel defaultValue={210} showSwatch />),
"command-search":()=>(<CommandSearch />),
"composed":()=>(<DefaultComposedChart />),
"confetti-cannon":()=>(<ConfettiCannon triggerLabel="Celebrate" />),
"contact-card-footer":()=>(<ContactCardFooter brand="Northstar" email="hello@example.com" />),
"conversation-list":()=>(<ConversationList conversations={[{id: "1", title: "Project notes", group: "Today"}]} />),
"cursor-text":()=>(<CursorText text="Humans" />),
"customers-table":()=>(<CustomersTable />),
"dappled-light":()=>(<DappledLight wind={0.65} clouds={0.28} />),
"dark-matrix":()=>(<DarkMatrix plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} groups={[{label: "Features", rows: [{label: "Projects", values: [true]}]}]} />),
"data":()=>(<DefaultChartData />),
"data-table":()=>(<DataTable data={[{id: "1", name: "Draft"}]} columns={[{id: "name", header: "Name"}]} rowId={row => row.id} />),
"datetime-picker":()=>(<DateTimePicker />),
"deployments-table":()=>(<DeploymentsTable />),
"depth":()=>(<DefaultDepthChart />),
"device-frame":()=>(<DeviceFrame variant="browser" url="https://velocityui.dev">Preview</DeviceFrame>),
"diff-view":()=>(<DiffView diffs={[{id: "1", path: "notes.txt", additions: 1, deletions: 0, lines: [{type: "add", text: "Updated"}]}]} />),
"domino-lettering":()=>(<DominoLettering text="One good move" />),
"dotted-map":()=>(<DottedMap />),
"dual-range-slider":()=>(<DualRangeSlider min={0} max={100} defaultValue={[20, 80]} />),
"eclipse":()=>(<Eclipse shape="circle" corona={1.15} interactive />),
"elastic-lettering":()=>(<ElasticLettering text="Built to bounce back" />),
"error-empty":()=>(<ErrorEmpty />),
"error-state":()=>(<ErrorState title="Could not load results" onRetry={() => {}} />),
"evervault-card":()=>(<EvervaultCard text="Cipher" />),
"faq-tabs-card":()=>(<FAQTabsCard />),
"feature-flags-table":()=>(<FeatureFlagsTable />),
"file-tree":()=>(<FileTree nodes={[{id:"src",name:"src",type:"folder",children:[{id:"app",name:"app.tsx",type:"file",status:"modified",additions:12}]}]} />),
"files-table":()=>(<FilesTable />),
"filter-empty":()=>(<FilterEmpty />),
"flame-paths":()=>(<FlamePaths origin="bottom" speed={0.55} interactive />),
"floating-indicator":()=>(<FloatingIndicator target={null} parent={null} />),
"floating-label-input":()=>(<FloatingLabelInput id="email" label="Email" />),
"follow-button":()=>(<FollowButton />),
"ghost-type":()=>(<GhostType value="Build a thoughtful interface" suggestion=" with accessible components" />),
"glass-flow":()=>(<GlassFlow mode="liquid" profile="prism" liquidColors={["#5227ff", "#ff9ffc"]} interactive autoplay />),
"glass-keys":()=>(<GlassKeys legends typing={0.5} interactive />),
"glass-tiles":()=>(<GlassTiles tileDensity={4} cursorInteraction><h2>Light in motion</h2></GlassTiles>),
"glitch-text":()=>(<GlitchText text="Signal in motion" />),
"glowing-ridges":()=>(<GlowingRidges layers={12} cursorInteraction />),
"glyph-lottery":()=>(<GlyphLottery text="Your lucky number" trigger="mount" direction="center" />),
"gradient-bars":()=>(<GradientBars mode="bars" barCount={8} cursorInteraction vertical />),
"gradient-tiers":()=>(<GradientTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"grain-wave":()=>(<GrainWave waveCount={25} cursorInteraction />),
"gravity-letters":()=>(<GravityLetters text="MADE TO MOVE" />),
"guided-tour":()=>(<GuidedTour open={false} steps={[{id:"s1",targetId:"hero",title:"Welcome",description:"Start here."}]} />),
"histogram":()=>(<DefaultHistogramChart />),
"hold-to-confirm":()=>(<HoldToConfirmButton onConfirm={() => alert("Confirmed")} label="Hold to confirm" />),
"horizon-bloom":()=>(<HorizonBloom bloom={1} atmosphere={1} stars={0.65} />),
"icon-cloud":()=>(<IconCloud items={[{id:"react",label:"React"},{id:"ts",label:"TypeScript"}]} />),
"inbox-empty":()=>(<InboxEmpty />),
"indicators":()=>(<DefaultIndicatorChart />),
"infinite-scroll":()=>(<InfiniteScroll isLoading={false} hasMore={false} next={() => {}}>Results</InfiniteScroll>),
"inline-edit":()=>(<InlineEdit before="Project " selection="draft" after=" is ready." suggestion="proposal" />),
"insight-cards":()=>(<InsightCards insights={[{id: "1", label: "Requests", value: "120"}]} />),
"integration-empty":()=>(<IntegrationEmpty />),
"interactive-grid":()=>(<InteractiveGrid variant="grid" cellSize={32} interactive />),
"inventory-table":()=>(<InventoryTable />),
"invite-empty":()=>(<InviteEmpty />),
"invoices-table":()=>(<InvoicesTable />),
"kbd-key":()=>(<KbdCombo keys="meta+k" />),
"leaderboard-table":()=>(<LeaderboardTable />),
"light-droplets":()=>(<LightDroplets count={64} chroma={0.65} cursorInteraction />),
"like-button":()=>(<LikeButton count={128} />),
"line":()=>(<DefaultLineChart />),
"link-preview":()=>(<LinkPreview href="https://ui.shadcn.com" title="shadcn/ui">shadcn/ui</LinkPreview>),
"link-search-footer":()=>(<LinkSearchFooter brand="Northstar" groups={[]} />),
"liquid-bars":()=>(<LiquidBars barCount={8} waveAmplitude={0.3} metallicContrast={0.85} />),
"loading-button":()=>(<LoadingButton loading>Saving</LoadingButton>),
"loading-state":()=>(<LoadingState label="Loading" variant="Dots" />),
"locked-empty":()=>(<LockedEmpty />),
"luminous-type":()=>(<LuminousType text="Look a little closer." />),
"magnetic-button":()=>(<MagneticButton strength={0.35}>Explore</MagneticButton>),
"maintenance-empty":()=>(<MaintenanceEmpty />),
"market":()=>(<DefaultMarketChart />),
"market-table":()=>(<MarketTable />),
"marquee":()=>(<Marquee pauseOnHover duration={18}><span>Velocity UI</span></Marquee>),
"mega-sitemap-footer":()=>(<MegaSitemapFooter brand="Northstar" columns={[]} />),
"memory-chips":()=>(<MemoryChips memories={[{id: "1", fact: "Prefers concise replies"}]} />),
"mentions":()=>(<Mentions options={[{value:"ada",label:"Ada",trigger:"@"}]} />),
"mesh-lettering":()=>(<MeshLettering text="Feels like air" colors={["#9b7cff", "#e6dcff"]} weave={0.4} />),
"message-actions":()=>(<MessageActions content="Hello" />),
"metal-button":()=>(<MetalButton>Continue</MetalButton>),
"metal-prompt-bar":()=>(<MetalPromptBar />),
"metallic-swirl":()=>(<MetallicSwirl mode="blend" colors={["#8a1f8f", "#ff4a9e"]} detail={5} sheen={0.4} interactive />),
"minimal-footer":()=>(<MinimalFooter brand="Northstar" clusters={[{title:"Explore",links:[{label:"Guide",href:"/guide"}]}]} />),
"model-selector":()=>(<ModelSelector models={[]} />),
"momentum-swirl":()=>(<MomentumSwirl arms={5} speed={0.8} interactive layers={22} />),
"morph-button":()=>(<MorphButton onAction={async () => {}}>Save</MorphButton>),
"morphing-dock":()=>(<MorphingDock items={[{id:"home",label:"Home",icon:<span>H</span>}]} />),
"nav-list-card":()=>(<NavListCard items={[{label: "Documentation", href: "/docs"}]} />),
"neon-reveal":()=>(<NeonReveal color="#38bdf8" mirrored={false} />),
"neural-grid-footer":()=>(<NeuralGridFooter brand="Northstar" />),
"newsletter-footer":()=>(<NewsletterFooter brand="Northstar" />),
"not-found-empty":()=>(<NotFoundEmpty />),
"notification-bell":()=>(<NotificationBell count={3} onClick={() => alert("Notifications")} />),
"notification-empty":()=>(<NotificationEmpty />),
"offline-empty":()=>(<OfflineEmpty />),
"offset-tiers":()=>(<OffsetTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"orbital-type":()=>(<OrbitalType text="Ideas in orbit ·" bands={11} />),
"orbiting-circles":()=>(<OrbitingCircles rows={[[{src:"/portrait-a.jpg",alt:"First portrait"}],[{src:"/portrait-b.jpg",alt:"Second portrait"},{src:"/portrait-c.jpg",alt:"Third portrait"}]]} circleSize={56} draggable />),
"order-book":()=>(<DefaultOrderBook />),
"orders-table":()=>(<OrdersTable />),
"page-flip":()=>(<PageFlip pages={[{id:"1",title:"Intro",body:"Start reading."}]} />),
"particle-text":()=>(<ParticleText text="brilliant." />),
"password-strength":()=>(<PasswordStrengthInput aria-label="Password" />),
"payments-table":()=>(<PaymentsTable />),
"pie":()=>(<DefaultPieChart />),
"policy-footer":()=>(<PolicyFooter brand="Northstar" categories={[]} />),
"portfolio":()=>(<DefaultPortfolioChart />),
"price":()=>(<DefaultPriceChart />),
"progressive-blur":()=>(<ProgressiveBlur position="bottom" height="40%" maxBlur={12} />),
"project-empty":()=>(<ProjectEmpty />),
"prompt-composer":()=>(<PromptComposer />),
"qr-code":()=>(<QRCode value="https://velocityui.dev" variant="rounded" />),
"quantity-stepper":()=>(<QuantityStepper />),
"quota-banner":()=>(<QuotaBanner used={75} limit={100} />),
"quota-empty":()=>(<QuotaEmpty />),
"radar":()=>(<DefaultRadarChart />),
"radar-sweep":()=>(<RadarSweep rings={4} speed={0.85} interactive />),
"radial":()=>(<DefaultRadialChart />),
"reaction-bar":()=>(<ReactionBar />),
"reasoning-trace":()=>(<ReasoningTrace steps={[]} status="complete" />),
"receipt-tiers":()=>(<ReceiptTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"recent-activity":()=>(<RecentActivity items={[{title: "Review", description: "Draft updated"}]} />),
"region-picker-footer":()=>(<RegionPickerFooter brand="Northstar" regions={[]} />),
"release-feed-footer":()=>(<ReleaseFeedFooter brand="Northstar" releases={[]} />),
"ribbon-type":()=>(<RibbonType text="Make space for ideas" ribbons={2} path="wave" />),
"rising-ink":()=>(<RisingInk text="Raise the standard." lift={0.5} radius={1.4} />),
"rubber-fluid":()=>(<RubberFluid colors={["#8b5cf6", "#ff69cf"]} foldDepth={1} />),
"sales-cta-footer":()=>(<SalesCtaFooter brand="Northstar" />),
"saved-empty":()=>(<SavedEmpty />),
"schedule-empty":()=>(<ScheduleEmpty />),
"scheduler":()=>(<Scheduler defaultView="week" defaultEvents={[{id:"1",title:"Sync",dayIndex:0,startHour:9,endHour:10}]} />),
"scratch-card":()=>(<ScratchCard>Project details</ScratchCard>),
"scroll-progress":()=>(<ScrollProgress variant="bar" showPercent />),
"search-empty":()=>(<SearchEmpty />),
"serif-tiers":()=>(<SerifTiers plans={[{id: "starter", name: "Starter", tagline: "For small teams", price: {monthly: 12, annual: 120}, cta: "Choose plan", features: ["Projects"]}]} heading="Plans" />),
"service-status-footer":()=>(<ServiceStatusFooter brand="Northstar" services={[]} />),
"shadcn-accordion":()=>(<Accordion type="single" collapsible><AccordionItem value="details"><AccordionTrigger>Details</AccordionTrigger><AccordionContent>Project details</AccordionContent></AccordionItem></Accordion>),
"shadcn-alert":()=>(<Alert><AlertTitle>Saved</AlertTitle><AlertDescription>Your changes are saved.</AlertDescription></Alert>),
"shadcn-alert-dialog":()=>(<AlertDialog><AlertDialogTrigger>Open</AlertDialogTrigger><AlertDialogContent><AlertDialogTitle>Confirm</AlertDialogTitle><AlertDialogDescription>Continue with this action?</AlertDialogDescription><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Continue</AlertDialogAction></AlertDialogContent></AlertDialog>),
"shadcn-aspect-ratio":()=>(<AspectRatio ratio={16 / 9}><div>Preview</div></AspectRatio>),
"shadcn-attachment":()=>(<Attachment><AttachmentContent><AttachmentTitle>Report.pdf</AttachmentTitle></AttachmentContent></Attachment>),
"shadcn-avatar":()=>(<Avatar><AvatarFallback>VU</AvatarFallback></Avatar>),
"shadcn-badge":()=>(<Badge>Active</Badge>),
"shadcn-breadcrumb":()=>(<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>),
"shadcn-bubble":()=>(<Bubble><BubbleContent>Hello</BubbleContent></Bubble>),
"shadcn-button":()=>(<Button onClick={() => alert('Saved')}>Save</Button>),
"shadcn-button-group":()=>(<ButtonGroup><button>Left</button><button>Right</button></ButtonGroup>),
"shadcn-calendar":()=>(<Calendar mode="single" />),
"shadcn-card":()=>(<Card><CardHeader><CardTitle>Project</CardTitle><CardDescription>Project details</CardDescription></CardHeader><CardContent>Overview</CardContent></Card>),
"shadcn-carousel":()=>(<Carousel><CarouselContent><CarouselItem>First</CarouselItem><CarouselItem>Second</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>),
"shadcn-chart":()=>(<ChartContainer config={{}}><div>Chart</div></ChartContainer>),
"shadcn-checkbox":()=>(<><Checkbox id="updates" /><label htmlFor="updates">Updates</label></>),
"shadcn-collapsible":()=>(<Collapsible><CollapsibleTrigger>Details</CollapsibleTrigger><CollapsibleContent>More information</CollapsibleContent></Collapsible>),
"shadcn-combobox":()=>(<Combobox items={["One","Two"]}><ComboboxInput placeholder="Choose" /><ComboboxContent><ComboboxList><ComboboxItem value="One">One</ComboboxItem></ComboboxList></ComboboxContent></Combobox>),
"shadcn-command":()=>(<Command><CommandInput placeholder="Search" /><CommandList><CommandEmpty>No results.</CommandEmpty><CommandItem>Open settings</CommandItem></CommandList></Command>),
"shadcn-context-menu":()=>(<ContextMenu><ContextMenuTrigger>Right click</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Copy</ContextMenuItem></ContextMenuContent></ContextMenu>),
"shadcn-dialog":()=>(<Dialog><DialogTrigger asChild><Button>Open</Button></DialogTrigger><DialogContent><DialogTitle>Settings</DialogTitle><DialogDescription>Manage your preferences.</DialogDescription><DialogClose>Close</DialogClose></DialogContent></Dialog>),
"shadcn-direction":()=>(<DirectionProvider dir="rtl"><span>Right to left</span></DirectionProvider>),
"shadcn-drawer":()=>(<Drawer><DrawerTrigger>Open</DrawerTrigger><DrawerContent><DrawerTitle>Details</DrawerTitle><DrawerDescription>More information</DrawerDescription></DrawerContent></Drawer>),
"shadcn-dropdown-menu":()=>(<DropdownMenu><DropdownMenuTrigger>Menu</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Settings</DropdownMenuItem></DropdownMenuContent></DropdownMenu>),
"shadcn-empty":()=>(<Empty><EmptyHeader><EmptyTitle>No results</EmptyTitle><EmptyDescription>Try another search.</EmptyDescription></EmptyHeader></Empty>),
"shadcn-field":()=>(<Field><FieldLabel htmlFor="email">Email</FieldLabel><input id="email" /><FieldDescription>Enter your email.</FieldDescription></Field>),
"shadcn-hover-card":()=>(<HoverCard><HoverCardTrigger href="/">Profile</HoverCardTrigger><HoverCardContent>Profile details</HoverCardContent></HoverCard>),
"shadcn-input":()=>(<Input type="email" aria-label="Email address" />),
"shadcn-input-group":()=>(<InputGroup><InputGroupInput placeholder="Search" /><InputGroupAddon>Search</InputGroupAddon></InputGroup>),
"shadcn-input-otp":()=>(<InputOTP maxLength={4}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /><InputOTPSlot index={3} /></InputOTPGroup></InputOTP>),
"shadcn-item":()=>(<Item><ItemContent><ItemTitle>Project</ItemTitle><ItemDescription>Project details</ItemDescription></ItemContent></Item>),
"shadcn-kbd":()=>(<Kbd>⌘ K</Kbd>),
"shadcn-label":()=>(<><Label htmlFor="email">Email</Label><input id="email" type="email" /></>),
"shadcn-marker":()=>(<Marker><MarkerContent>New</MarkerContent></Marker>),
"shadcn-menubar":()=>(<Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>Open</MenubarItem></MenubarContent></MenubarMenu></Menubar>),
"shadcn-message":()=>(<Message><MessageContent>Hello</MessageContent></Message>),
"shadcn-message-scroller":()=>(<MessageScrollerProvider><MessageScroller><MessageScrollerViewport><MessageScrollerContent>Messages</MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider>),
"shadcn-native-select":()=>(<NativeSelect><NativeSelectOption value="one">One</NativeSelectOption></NativeSelect>),
"shadcn-navigation-menu":()=>(<NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Explore</NavigationMenuTrigger><NavigationMenuContent>Links</NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>),
"shadcn-pagination":()=>(<Pagination><PaginationContent><PaginationItem><PaginationLink href="?page=1" isActive>1</PaginationLink></PaginationItem></PaginationContent></Pagination>),
"shadcn-popover":()=>(<Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent>Project details</PopoverContent></Popover>),
"shadcn-progress":()=>(<Progress value={65} />),
"shadcn-radio-group":()=>(<RadioGroup defaultValue="one"><RadioGroupItem value="one" aria-label="One" /><RadioGroupItem value="two" aria-label="Two" /></RadioGroup>),
"shadcn-resizable":()=>(<ResizablePanelGroup orientation="horizontal"><ResizablePanel>One</ResizablePanel><ResizableHandle /><ResizablePanel>Two</ResizablePanel></ResizablePanelGroup>),
"shadcn-scroll-area":()=>(<ScrollArea className="h-32"><div className="h-64">Scrollable content</div></ScrollArea>),
"shadcn-select":()=>(<Select defaultValue="daily"><SelectTrigger aria-label="Frequency"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="daily">Daily</SelectItem><SelectItem value="weekly">Weekly</SelectItem></SelectContent></Select>),
"shadcn-separator":()=>(<Separator />),
"shadcn-sheet":()=>(<Sheet><SheetTrigger>Open</SheetTrigger><SheetContent><SheetTitle>Settings</SheetTitle><SheetDescription>Preferences</SheetDescription></SheetContent></Sheet>),
"shadcn-sidebar":()=>(<SidebarProvider><Sidebar><SidebarContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton>Home</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarContent></Sidebar></SidebarProvider>),
"shadcn-skeleton":()=>(<Skeleton className="h-8 w-32" />),
"shadcn-slider":()=>(<Slider aria-label="Volume" defaultValue={[50]} max={100} />),
"shadcn-spinner":()=>(<Spinner />),
"shadcn-switch":()=>(<Switch aria-label="Notifications" />),
"shadcn-table":()=>(<Table><TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Example</TableCell></TableRow></TableBody></Table>),
"shadcn-tabs":()=>(<Tabs defaultValue="overview"><TabsList><TabsTrigger value="overview">Overview</TabsTrigger></TabsList><TabsContent value="overview">Project overview</TabsContent></Tabs>),
"shadcn-textarea":()=>(<Textarea aria-label="Notes" placeholder="Add notes" />),
"shadcn-toggle":()=>(<Toggle aria-label="Bold">B</Toggle>),
"shadcn-toggle-group":()=>(<ToggleGroup type="single" defaultValue="one"><ToggleGroupItem value="one">One</ToggleGroupItem><ToggleGroupItem value="two">Two</ToggleGroupItem></ToggleGroup>),
"shadcn-tooltip":()=>(<TooltipProvider><Tooltip><TooltipTrigger>Help</TooltipTrigger><TooltipContent>Open help</TooltipContent></Tooltip></TooltipProvider>),
"share-button":()=>(<ShareButton copyValue="https://example.com" />),
"shatter-type":()=>(<ShatterType text="Shatter" />),
"signal-type":()=>(<SignalType text="Open to possibility" trigger="mount" />),
"signature-pad":()=>(<SignaturePad mode="draw" />),
"skeleton-reveal":()=>(<SkeletonReveal loading={true} skeleton={<span>Loading</span>}>Project details</SkeletonReveal>),
"smoke-type":()=>(<SmokeType text="Out of thin air" trigger="mount" />),
"social-proof-footer":()=>(<SocialProofFooter brand="Northstar" stats={[]} />),
"spectral-clouds":()=>(<SpectralClouds steps={40} octaves={4} spectrum={0.85} cursorInteraction />),
"spectral-tiles":()=>(<SpectralTiles grid={16} interactive ripple />),
"speeding-text":()=>(<SpeedingText value={20000} from={0} prefix="$" />),
"stack-trace":()=>(<StackTrace errorName="TypeError" message="Invalid payload" frames={[{fn:"parse",file:"src/index.ts",line:12}]} />),
"staggered-text":()=>(<StaggeredText text="Build faster than ever" segmentBy="words" />),
"star-rating":()=>(<StarRating showValue />),
"stat-cards":()=>(<DefaultStatCards />),
"status-tracker":()=>(<StatusTracker stages={[{id: "1", label: "Review"}]} activeIndex={0} />),
"sticker-text":()=>(<StickerText text="AI Agents" stickers={["🚀", "✨"]} />),
"sticky-banner":()=>(<StickyBanner actionLabel="Read more">Release v2.0 is live.</StickyBanner>),
"stipple-gradient":()=>(<StippleGradient colors={["#5227ff", "#ff6b4a"]} layers={10} pixelSize={1} interactive />),
"stipple-type":()=>(<StippleType text="Made by hand" />),
"story-player":()=>(<StoryPlayer stories={[{id:"1",title:"Release notes",subtitle:"What changed."}]} />),
"streaming-text":()=>(<StreamingText text="Hello" />),
"subagent-card":()=>(<SubagentCard role="Auditor" task="Verify exports" status="completed" />),
"suggestion-banner":()=>(<SuggestionBanner suggestion="Review the summary" onApply={() => {}} />),
"swipe-to-delete":()=>(<SwipeToDelete label="Draft" onDelete={() => {}}>Draft</SwipeToDelete>),
"table-empty":()=>(<TableEmpty />),
"task-checkbox":()=>(<TaskCheckbox label="Review changes" />),
"task-rows":()=>(<TaskRows tasks={[{id: "1", title: "Review", status: "queued"}]} />),
"team-members-table":()=>(<TeamMembersTable />),
"terminal-rain":()=>(<TerminalRain mode="rain" speed={1} interactive />),
"tessera-trail":()=>(<TesseraTrail text="HELLO" colors={["#f97316", "#fb7185"]} />),
"test-results":()=>(<TestResults suites={[{id:"core",name:"Core suite",cases:[{id:"t1",name:"renders",status:"passed",durationMs:14}]}]} />),
"text-cube":()=>(<TextCube word="VELOCITY" fill="letters" density={36} />),
"text-morph":()=>(<TextMorph words={["Imagine", "Create", "Launch"]} trigger="auto" />),
"text-states":()=>(<TextStates text="Ready" />),
"thinking-dots":()=>(<ThinkingDots label="Thinking" />),
"tickets-table":()=>(<TicketsTable />),
"tilt-card":()=>(<TiltCard><TiltCardItem depth={40}>Project details</TiltCardItem></TiltCard>),
"token-stream-footer":()=>(<TokenStreamFooter brand="Northstar" manifesto="Build useful interfaces." />),
"tool-chips":()=>(<ToolChips calls={[]} />),
"top-pages-table":()=>(<TopPagesTable />),
"transfer-funds-card":()=>(<TransferFundsCard amount="25.00" onConfirm={() => {}} />),
"transfer-list":()=>(<TransferList dataSource={[{key:"a",label:"Analytics"},{key:"b",label:"Billing"}]} />),
"trash-empty":()=>(<TrashEmpty />),
"tree-nav":()=>(<TreeNav items={[{ label:"Home", href:"/" }]} />),
"tree-select":()=>(<TreeSelect treeData={[{value:"eng",label:"Engineering",children:[{value:"fe",label:"Frontend"}]}]} />),
"trust-center-footer":()=>(<TrustCenterFooter brand="Northstar" badges={[]} />),
"typographic-wall":()=>(<TypographicWall words="Work|Studio|Journal" layout="scatter" />),
"undo-pill":()=>(<UndoPill open onUndo={() => {}} onExpire={() => {}} />),
"upload-empty":()=>(<UploadEmpty />),
"usage-meter":()=>(<UsageMeter usage={{promptTokens: 1200, completionTokens: 400, contextWindow: 16000}} />),
"vapor-type":()=>(<VaporType words={["Imagine", "Create", "Inspire"]} />),
"video-dialog":()=>(<VideoDialog title="Product walkthrough" />),
"voice-input":()=>(<VoiceInput state="idle" onStart={() => {}} />),
"voice-visualizer":()=>(<VoiceVisualizer mode="bars" state="listening" />),
"waitlist-footer":()=>(<WaitlistFooter brand="Northstar" />),
"watermark":()=>(<Watermark content="Velocity UI">Confidential preview</Watermark>),
"wave-lettering":()=>(<WaveLettering text="FORM FOLLOWS FEELING ·" rows={24} amplitude={1.2} />),
"web-search":()=>(<WebSearch query="Project guide" results={[{id: "1", title: "Guide", domain: "example.com"}]} />),
"webhook-empty":()=>(<WebhookEmpty />),
"wordmark-spotlight-footer":()=>(<WordmarkSpotlightFooter wordmark="Northstar" />),
"neural-web":()=>(<NeuralWeb mode="filaments" strandCount={14} interactive />),
"pixel-matrix":()=>(<PixelMatrix mode="circuit" cellSize={18} interactive />),
"warp-tunnel":()=>(<WarpTunnel mode="lightspeed" density={90} interactive />),
"starfield-cosmos":()=>(<StarfieldCosmos mode="astral-shell" count={140} interactive />),
"glyph-field":()=>(<GlyphField mode="orb" cellSize={13} interactive />),
"glass-coins":()=>(<GlassCoins coinCount={16} speed={1} interactive />),
"cosmic-orb":()=>(<CosmicOrb mode="agentic-ball" interactive />),
"pin-screen":()=>(<PinScreen text="VUI" />),
"receipt-printer":()=>(<ReceiptPrinter items={[{ label: "UI Kit", amount: "$0" }]} total="$0" />),
"cursor-suite":()=>(<CursorSuite mode="drafting"><div className="p-8">Workspace</div></CursorSuite>),
"shader-reveal":()=>(<ShaderReveal baseLayer={<div>Before</div>} revealLayer={<div>After</div>} />),
"tracing-beam":()=>(<TracingBeam sections={[{ id: "1", title: "Setup", content: "Configure registry." }]} />),
"globe-3d":()=>(<Globe3D size={280} />),
"animated-list":()=>(<AnimatedList items={[{ id: "1", title: "Build passed", description: "0 errors", time: "now" }]} />),
"card-stack":()=>(<CardStack items={[{ id: "1", title: "Card", content: "Interactive deck" }]} />),
"code-morph":()=>(<CodeMorph steps={[{ id: "a", label: "v1", code: "const x = 1" }]} />),
"descriptions-list":()=>(<DescriptionsList items={[{ label: "Status", value: "Healthy" }]} />),
"result-state":()=>(<ResultState status="success" title="Deployment complete" subtitle="All checks passed." />),
"speed-dial":()=>(<SpeedDial actions={[{ id: "new", label: "Create", icon: <span>+</span> }]} />),
"masonry-grid":()=>(<MasonryGrid columns={3}><div>Card A</div><div>Card B</div></MasonryGrid>),
"tag-input":()=>(<TagInput defaultValue={["react", "ui"]} />),
"text-effects":()=>(<TextEffects text="VELOCITY LABS" variant="aurora" />),
"spotlight-card":()=>(<SpotlightCard variant="spotlight"><h3>Spotlight</h3></SpotlightCard>),
"instrument-dial":()=>(<InstrumentDial label="Throughput" value={74} max={100} unit="%" />),
"shimmer-button":()=>(<ShimmerButton variant="shimmer">Deploy</ShimmerButton>),
"tweet-card":()=>(<TweetCard authorName="Velocity" handle="velocityui" body="Composable React primitives." />),
"blur-fade":()=>(<BlurFade inViewOnly={false}><div>Content</div></BlurFade>),
"scroll-velocity":()=>(<ScrollVelocity text="VELOCITY UI" baseVelocity={36} rows={2} />),
"macbook-scroll":()=>(<MacbookScroll><div className="p-8">Viewport</div></MacbookScroll>),
"hero-parallax":()=>(<HeroParallax items={[{ id: "1", title: "Module", category: "UI" }]} />),
"testimonial-deck":()=>(<TestimonialDeck items={[{ id: "1", initials: "AK", name: "Aria", role: "Lead", quote: "Fast UI." }]} />),
"sticky-scroll":()=>(<StickyScroll chapters={[{ id: "1", title: "Step", description: "Details", preview: <span>Preview</span> }]} />),
"floating-pill-nav":()=>(<FloatingPillNav items={[{ id: "docs", label: "Docs" }]} />),
"flip-words":()=>(<WordFlipper words={["faster", "cleaner"]} mode="flip" />),
"compare-slider":()=>(<CompareSlider before={<div>Before</div>} after={<div>After</div>} />),
"json-input":()=>(<JsonInput defaultValue='{"ok":true}' />),
"copy-button":()=>(<CopyButton value="npx shadcn@latest add @spectrumui/globe-3d" />),
"spoiler-reveal":()=>(<SpoilerReveal maxHeight={84}><p>Expandable content.</p></SpoilerReveal>),
"dot-matrix-clock":()=>(<DotMatrixClock use24Hour />),
"constellation-gallery":()=>(<ConstellationGallery items={[{ id: "1", title: "Shader", tag: "01", gradient: "linear-gradient(135deg,#0284c7,#4f46e5)" }]} />),
"draggable-grid":()=>(<DraggableGrid items={[{ id: "1", title: "Tile", subtitle: "UI", accent: "#38bdf8" }]} />),
"elastic-reel":()=>(<ElasticReel items={[{ id: "1", title: "Reel", caption: "Details", gradient: "linear-gradient(135deg,#0284c7,#1e3a8a)" }]} />),
"luma-cards":()=>(<LumaCards title="Luma" subtitle="Depth & chroma" effect="parallax" />),
"arc-list":()=>(<ArcList items={[{ id: "1", title: "Primitives", subtitle: "Core", gradient: "linear-gradient(135deg,#0ea5e9,#2563eb)" }]} />),
"parallax-pills":()=>(<ParallaxPills pills={[{ label: "React", depth: 1.2 }]} />),
"preloader-suite":()=>(<PreloaderSuite variant="counter" brand="VELOCITY UI" />),
"electric-border":()=>(<ElectricBorder><div className="p-4">Content</div></ElectricBorder>),
"true-focus":()=>(<TrueFocus sentence="Design Systems At Scale" />),
"falling-text":()=>(<FallingText text="React TypeScript Accessible" />),
"circular-text":()=>(<CircularText text="VELOCITY UI • " />),
"pixel-transition":()=>(<PixelTransition firstContent={<div>A</div>} secondContent={<div>B</div>} />),
"number-formatter":()=>(<NumberFormatter value={12490.5} styleFormat="currency" />),
"loading-overlay":()=>(<LoadingOverlay visible><div>Panel</div></LoadingOverlay>),
"overflow-list":()=>(<OverflowList items={["A", "B", "C", "D", "E"]} maxVisible={3} />),
"phone-input":()=>(<PhoneInput defaultValue="(415) 555-0192" />),
"mask-input":()=>(<MaskInput mask="0000 0000 0000 0000" label="Card Number" />),
"color-input":()=>(<ColorInput defaultValue="#38bdf8" />),
"theme-toggler":()=>(<ThemeToggler theme="dark" />),
"anchor-nav":()=>(<AnchorNav sections={[{ id: "intro", label: "Intro" }]} />),
"segmented-tabs":()=>(<SegmentedTabs items={[{ id: "a", label: "Preview" }, { id: "b", label: "Code" }]} />),
"split-flap":()=>(<SplitFlap messages={["VELOCITY UI", "READY NOW"]} />),
"liquid-glass-card":()=>(<LiquidGlassCard><p>Frosted glass</p></LiquidGlassCard>),
"metallic-paint":()=>(<MetallicPaint label="VELOCITY" />),
"scrambled-text":()=>(<ScrambledText text="HOVER TO SCRAMBLE" />),
"fuzzy-text":()=>(<FuzzyText text="SIGNAL INTERFERENCE" />),
"image-trail":()=>(<ImageTrail />),
"water-drop-button":()=>(<WaterDropButton>Launch Surface</WaterDropButton>),
"ascii-art":()=>(<AsciiArt preset="velocity" />),
"contribution-graph":()=>(<ContributionGraph weeks={18} />),
"stat-card":()=>(<StatCard label="Weekly Installs" value="48,920" delta="+18.4%" />),
"dock-magnify":()=>(<DockMagnify items={[{ id: "home", label: "Home", icon: <span>H</span> }]} />),
"cool-mode-burst":()=>(<CoolModeBurst><button type="button">Burst</button></CoolModeBurst>),
"highlighter-text":()=>(<HighlighterText variant="underline">Velocity UI</HighlighterText>),
"otp-delivered-card":()=>(<OtpDeliveredCard recipient="alex@velocity.ui" />),
"incident-timeline-card":()=>(<IncidentTimelineCard />),
"pixel-keycap-row":()=>(<PixelKeycapRow />),
"usage-meter-card":()=>(<UsageMeterCard />),
"bento-analytics-block":()=>(<BentoAnalyticsBlock />),
"docker-compose-block":()=>(<DockerComposeBlock />),
"dns-records-block":()=>(<DnsRecordsBlock />),
"kanban-sprint-board":()=>(<KanbanSprintBoard />),
"pricing-calculator-block":()=>(<PricingCalculatorBlock />),
"credit-card-3d":()=>(<CreditCard3D />),
"spin-viewer-3d":()=>(<SpinViewer3D />),
"particle-chart":()=>(<ParticleChart />),
"audio-player-studio":()=>(<AudioPlayerStudio />),
"rich-text-toolbar":()=>(<RichTextToolbar />),
"password-gate-modal":()=>(<PasswordGateModal />),
"ai-model-router":()=>(<AiModelRouter />),
"file-upload-queue":()=>(<FileUploadQueue />),
"graphql-explorer-block":()=>(<GraphQLExplorerBlock />),
"checkout-payment-block":()=>(<CheckoutPaymentBlock />),
"webhook-tester-block":()=>(<WebhookTesterBlock />),
"invoice-builder-block":()=>(<InvoiceBuilderBlock />),
"megamenu-header-block":()=>(<MegaMenuHeaderBlock />),
"notification-center-block":()=>(<NotificationCenterBlock />),
"cohort-heatmap-block":()=>(<CohortHeatmapBlock />),
"diff-inspector-block":()=>(<DiffInspectorBlock />),
"cron-schedule-builder":()=>(<CronScheduleBuilder />),
"regex-tester-card":()=>(<RegexTesterCard />),
"product-colorway-card":()=>(<ProductColorwayCard />),
"hotkey-cheat-sheet":()=>(<HotkeyCheatSheet />),
"currency-converter-widget":()=>(<CurrencyConverterWidget />),
"api-key-generator":()=>(<ApiKeyGenerator />),
"jwt-token-decoder":()=>(<JwtTokenDecoder />),
"scroll-depth-tracker":()=>(<ScrollDepthTracker />),
"stepper-wizard-card":()=>(<StepperWizardCard />),
"color-contrast-checker":()=>(<ColorContrastChecker />),
"rating-breakdown-card":()=>(<RatingBreakdownCard />),
"command-palette-preview":()=>(<CommandPalettePreview />),
"git-branch-badge":()=>(<GitBranchBadge />),
"environment-diff-card":()=>(<EnvironmentDiffCard />),
"countdown-timer-pill":()=>(<CountdownTimerPill />),
"role-permission-matrix-block":()=>(<RolePermissionMatrixBlock />),
"sso-configure-block":()=>(<SsoConfigureBlock />),
"deployment-logs-block":()=>(<DeploymentLogsBlock />),
"testimonial-video-wall-block":()=>(<TestimonialVideoWallBlock />),
"billing-usage-forecast-block":()=>(<BillingUsageForecastBlock />),
"feature-flag-rollout-block":()=>(<FeatureFlagRolloutBlock />),
"changelog-release-feed-block":()=>(<ChangelogReleaseFeedBlock />),
"faq-search-accordion-block":()=>(<FaqSearchAccordionBlock />),
"team-directory-invite-block":()=>(<TeamDirectoryInviteBlock />),
"api-endpoint-playground-block":()=>(<ApiEndpointPlaygroundBlock />),
"cart-drawer-summary-block":()=>(<CartDrawerSummaryBlock />),
"newsletter-digest-block":()=>(<NewsletterDigestBlock />),
"audit-trail-filter-block":()=>(<AuditTrailFilterBlock />),
"onboarding-checklist-block":()=>(<OnboardingChecklistBlock />),
"pricing-tier-comparison-block":()=>(<PricingTierComparisonBlock />),
"sql-query-pill":()=>(<SqlQueryPill />),
"token-usage-meter":()=>(<TokenUsageMeter />),
"keyboard-shortcut-bar":()=>(<KeyboardShortcutBar />),
"password-strength-meter":()=>(<PasswordStrengthMeter />),
"otp-countdown-input":()=>(<OtpCountdownInput />),
"latency-sparkline-card":()=>(<LatencySparklineCard />),
"release-status-pill":()=>(<ReleaseStatusPill />),
"file-size-converter":()=>(<FileSizeConverter />),
"ip-subnet-calculator":()=>(<IpSubnetCalculator />),
"aspect-ratio-previewer":()=>(<AspectRatioPreviewer />),
"markdown-toolbar-mini":()=>(<MarkdownToolbarMini />),
"confetti-trigger-button":()=>(<ConfettiTriggerButton />),
"timezone-overlap-strip":()=>(<TimezoneOverlapStrip />),
"color-palette-extractor":()=>(<ColorPaletteExtractor />),
"pricing-seat-slider":()=>(<PricingSeatSlider />),
"webhook-signature-badge":()=>(<WebhookSignatureBadge />),
"storage-bucket-card":()=>(<StorageBucketCard />),
"semver-bump-picker":()=>(<SemverBumpPicker />),
"gradient-angle-dial":()=>(<GradientAngleDial />),
"reading-time-badge":()=>(<ReadingTimeBadge />),
"dns-propagation-badge":()=>(<DnsPropagationBadge />),
"split-cta-button":()=>(<SplitCtaButton />),
"avatar-status-card":()=>(<AvatarStatusCard />),
"cache-purge-pill":()=>(<CachePurgePill />),
"json-path-explorer":()=>(<JsonPathExplorer />),
"multi-tenant-org-switcher-block":()=>(<MultiTenantOrgSwitcherBlock />),
"sql-query-workbench-block":()=>(<SqlQueryWorkbenchBlock />),
"webhook-replay-inspector-block":()=>(<WebhookReplayInspectorBlock />),
"incident-postmortem-block":()=>(<IncidentPostmortemBlock />),
"ai-prompt-library-block":()=>(<AiPromptLibraryBlock />),
"customer-nps-survey-block":()=>(<CustomerNpsSurveyBlock />),
"release-roadmap-kanban-block":()=>(<ReleaseRoadmapKanbanBlock />),
"invoice-history-table-block":()=>(<InvoiceHistoryTableBlock />),
"cookie-consent-preferences-block":()=>(<CookieConsentPreferencesBlock />),
"api-rate-limit-monitor-block":()=>(<ApiRateLimitMonitorBlock />),
"empty-search-recovery-block":()=>(<EmptySearchRecoveryBlock />),
"two-factor-setup-block":()=>(<TwoFactorSetupBlock />),
"feature-comparison-matrix-block":()=>(<FeatureComparisonMatrixBlock />),
"support-ticket-triage-block":()=>(<SupportTicketTriageBlock />),
"domain-dns-setup-block":()=>(<DomainDnsSetupBlock />),
"experiment-ab-results-block":()=>(<ExperimentAbResultsBlock />),
"notification-digest-rules-block":()=>(<NotificationDigestRulesBlock />),
"onboarding-role-picker-block":()=>(<OnboardingRolePickerBlock />),
"revenue-mrr-breakdown-block":()=>(<RevenueMrrBreakdownBlock />),
"code-snippet-tabs-block":()=>(<CodeSnippetTabsBlock />),
"usage-quota-upgrade-block":()=>(<UsageQuotaUpgradeBlock />),
"footer-sitemap-newsletter-block":()=>(<FooterSitemapNewsletterBlock />),
"maintenance-status-banner-block":()=>(<MaintenanceStatusBannerBlock />),
"data-export-scheduler-block":()=>(<DataExportSchedulerBlock />),
"checkout-upsell-addon-block":()=>(<CheckoutUpsellAddonBlock />),
"http-status-badge":()=>(<HttpStatusBadge />),
"cron-next-runs":()=>(<CronNextRuns />),
"jwt-expiry-countdown":()=>(<JwtExpiryCountdown />),
"env-var-mask":()=>(<EnvVarMask />),
"semver-range-checker":()=>(<SemverRangeChecker />),
"pixel-grid-avatar":()=>(<PixelGridAvatar />),
"keyboard-chord-detector":()=>(<KeyboardChordDetector />),
"metric-delta-chip":()=>(<MetricDeltaChip />),
"file-tree-mini":()=>(<FileTreeMini />),
"color-blindness-preview":()=>(<ColorBlindnessPreview />),
"rate-limit-header-card":()=>(<RateLimitHeaderCard />),
"slug-sanitizer-input":()=>(<SlugSanitizerInput />),
"css-shadow-generator":()=>(<CssShadowGenerator />),
"base64-codec-pill":()=>(<Base64CodecPill />),
"viewport-breakpoint-pill":()=>(<ViewportBreakpointPill />),
"billing-cycle-pill":()=>(<BillingCyclePill />),
"webhook-event-chip":()=>(<WebhookEventChip />),
"copy-command-bar":()=>(<CopyCommandBar />),
"date-range-presets":()=>(<DateRangePresets />),
"status-uptime-bars":()=>(<StatusUptimeBars />),
"priority-selector-pill":()=>(<PrioritySelectorPill />),
"font-scale-preview":()=>(<FontScalePreview />),
"audio-waveform-mini":()=>(<AudioWaveformMini />),
"card-flip-reveal":()=>(<CardFlipReveal />),
"tag-filter-strip":()=>(<TagFilterStrip />),
"feature-flag-targeting-block":()=>(<FeatureFlagTargetingBlock />),
"database-migration-runner-block":()=>(<DatabaseMigrationRunnerBlock />),
"payment-method-vault-block":()=>(<PaymentMethodVaultBlock />),
"slack-integration-mapper-block":()=>(<SlackIntegrationMapperBlock />),
"llm-eval-benchmark-block":()=>(<LlmEvalBenchmarkBlock />),
"changelog-subscribe-modal-block":()=>(<ChangelogSubscribeModalBlock />),
"empty-api-keys-block":()=>(<EmptyApiKeysBlock />),
"seat-allocation-department-block":()=>(<SeatAllocationDepartmentBlock />),
"log-retention-policy-block":()=>(<LogRetentionPolicyBlock />),
"realtime-visitors-map-block":()=>(<RealtimeVisitorsMapBlock />),
"oauth-app-permissions-block":()=>(<OauthAppPermissionsBlock />),
"referral-program-tracker-block":()=>(<ReferralProgramTrackerBlock />),
"git-pull-request-checks-block":()=>(<GitPullRequestChecksBlock />),
"workspace-danger-zone-block":()=>(<WorkspaceDangerZoneBlock />),
"email-template-preview-block":()=>(<EmailTemplatePreviewBlock />),
"cohort-retention-table-block":()=>(<CohortRetentionTableBlock />),
"ssh-key-manager-block":()=>(<SshKeyManagerBlock />),
"subscription-pause-flow-block":()=>(<SubscriptionPauseFlowBlock />),
"ai-system-prompt-editor-block":()=>(<AiSystemPromptEditorBlock />),
"footer-trust-badges-block":()=>(<FooterTrustBadgesBlock />),
"error-boundary-recovery-block":()=>(<ErrorBoundaryRecoveryBlock />),
"funnel-conversion-chart-block":()=>(<FunnelConversionChartBlock />),
"ip-allowlist-rules-block":()=>(<IpAllowlistRulesBlock />),
"credit-pack-topup-block":()=>(<CreditPackTopupBlock />),
"footer-status-bar-block":()=>(<FooterStatusBarBlock />),
"hash-checksum-pill":()=>(<HashChecksumPill />),
"toast-position-picker":()=>(<ToastPositionPicker />),
"regex-flag-toggles":()=>(<RegexFlagToggles />),
"cpu-memory-gauge":()=>(<CpuMemoryGauge />),
"skeleton-layout-switcher":()=>(<SkeletonLayoutSwitcher />),
"border-radius-inspector":()=>(<BorderRadiusInspector />),
"locale-currency-pill":()=>(<LocaleCurrencyPill />),
"markdown-badge-preview":()=>(<MarkdownBadgePreview />),
"countdown-progress-ring":()=>(<CountdownProgressRing />),
"shortcut-keycap-pair":()=>(<ShortcutKeycapPair />),
"sso-domain-verification-block":()=>(<SsoDomainVerificationBlock />),
"ai-streaming-response-block":()=>(<AiStreamingResponseBlock />),
"usage-invoice-estimator-block":()=>(<UsageInvoiceEstimatorBlock />),
"webhook-secret-rotation-block":()=>(<WebhookSecretRotationBlock />),
"analytics-kpi-sparkgrid-block":()=>(<AnalyticsKpiSparkgridBlock />),
"footer-changelog-status-block":()=>(<FooterChangelogStatusBlock />),
"empty-webhooks-onboarding-block":()=>(<EmptyWebhooksOnboardingBlock />),
"pricing-faq-split-block":()=>(<PricingFaqSplitBlock />),
"api-token-scopes-block":()=>(<ApiTokenScopesBlock />),
"latency-percentile-chart-block":()=>(<LatencyPercentileChartBlock />),
"transfer-dual-list":()=>(<TransferDualList />),
"pin-code-input":()=>(<PinCodeInput />),
"radial-gauge-meter":()=>(<RadialGaugeMeter />),
"sparkline-stat-tile":()=>(<SparklineStatTile />),
"spotlight-command-input":()=>(<SpotlightCommandInput />),
"segmented-pill-control":()=>(<SegmentedPillControl />),
"floating-dock-rail":()=>(<FloatingDockRail />),
"confetti-milestone-card":()=>(<ConfettiMilestoneCard />),
"typing-effect-headline":()=>(<TypingEffectHeadline />),
"number-counter-ticker":()=>(<NumberCounterTicker />),
"rating-emoji-feedback":()=>(<RatingEmojiFeedback />),
"collapsible-alert-banner":()=>(<CollapsibleAlertBanner />),
"breadcrumb-overflow-trail":()=>(<BreadcrumbOverflowTrail />),
"chip-input-tags":()=>(<ChipInputTags />),
"color-swatch-picker":()=>(<ColorSwatchPicker />),
"timeline-activity-feed":()=>(<TimelineActivityFeed />),
"drawer-slide-panel":()=>(<DrawerSlidePanel />),
"popover-filter-menu":()=>(<PopoverFilterMenu />),
"copy-snippet-inline":()=>(<CopySnippetInline />),
"progress-step-bar":()=>(<ProgressStepBar />),
"skeleton-card-grid":()=>(<SkeletonCardGrid />),
"toggle-group-toolbar":()=>(<ToggleGroupToolbar />),
"avatar-group-stack":()=>(<AvatarGroupStack />),
"image-zoom-loupe":()=>(<ImageZoomLoupe />),
"kbd-shortcut-hint":()=>(<KbdShortcutHint />),
"accordion-faq-compact":()=>(<AccordionFaqCompact />),
"split-pane-resizer":()=>(<SplitPaneResizer />),
"scroll-to-top-fab":()=>(<ScrollToTopFab />),
"stat-comparison-card":()=>(<StatComparisonCard />),
"empty-state-action-card":()=>(<EmptyStateActionCard />),
"feature-rollout-schedule-block":()=>(<FeatureRolloutScheduleBlock />),
"ai-rag-citations-block":()=>(<AiRagCitationsBlock />),
"stripe-webhook-events-block":()=>(<StripeWebhookEventsBlock />),
"annual-savings-calculator-block":()=>(<AnnualSavingsCalculatorBlock />),
"empty-analytics-connect-block":()=>(<EmptyAnalyticsConnectBlock />),
"footer-multi-column-legal-block":()=>(<FooterMultiColumnLegalBlock />),
"realtime-error-budget-block":()=>(<RealtimeErrorBudgetBlock />),
"team-sso-enforcer-block":()=>(<TeamSsoEnforcerBlock />),
"usage-tier-overage-block":()=>(<UsageTierOverageBlock />),
"database-backup-snapshots-block":()=>(<DatabaseBackupSnapshotsBlock />),
"onboarding-checklist-progress-block":()=>(<OnboardingChecklistProgressBlock />),
"api-latency-heatmap-block":()=>(<ApiLatencyHeatmapBlock />),
"checkout-coupon-applied-block":()=>(<CheckoutCouponAppliedBlock />),
"ai-model-fallback-chain-block":()=>(<AiModelFallbackChainBlock />),
"footer-social-newsletter-block":()=>(<FooterSocialNewsletterBlock />),
"audit-compliance-export-block":()=>(<AuditComplianceExportBlock />),
"empty-integrations-hub-block":()=>(<EmptyIntegrationsHubBlock />),
"conversion-cohort-bars-block":()=>(<ConversionCohortBarsBlock />),
"enterprise-quote-request-block":()=>(<EnterpriseQuoteRequestBlock />),
"release-canary-traffic-block":()=>(<ReleaseCanaryTrafficBlock />),
"day-agenda-compact":()=>(<DayAgendaCompact />),
"up-next-card":()=>(<UpNextCard />),
"schedule-board":()=>(<ScheduleBoard />),
"multi-day-timeline":()=>(<MultiDayTimeline />),
"pomodoro-focus":()=>(<PomodoroFocus />),
"task-checklist":()=>(<TaskChecklist />),
"habit-streak-matrix":()=>(<HabitStreakMatrix />),
"quick-note-pad":()=>(<QuickNotePad />),
"meeting-countdown":()=>(<MeetingCountdown />),
"daily-goals-rings":()=>(<DailyGoalsRings />),
"analog-stopwatch":()=>(<AnalogStopwatch />),
"scroll-wheel-time-picker":()=>(<ScrollWheelTimePicker />),
"minimal-analog-clock":()=>(<MinimalAnalogClock />),
"classic-analog-clock":()=>(<ClassicAnalogClock />),
"world-clock-strip":()=>(<WorldClockStrip />),
"flip-digital-clock":()=>(<FlipDigitalClock />),
"interval-timer":()=>(<IntervalTimer />),
"event-countdown-tile":()=>(<EventCountdownTile />),
"minimal-date-tile":()=>(<MinimalDateTile />),
"mini-month-calendar":()=>(<MiniMonthCalendar />),
"split-date-calendar":()=>(<SplitDateCalendar />),
"week-strip-agenda":()=>(<WeekStripAgenda />),
"price-availability-calendar":()=>(<PriceAvailabilityCalendar />),
"date-range-picker-widget":()=>(<DateRangePickerWidget />),
"year-progress-tile":()=>(<YearProgressTile />),
"dual-line-traffic-card":()=>(<DualLineTrafficCard />),
"traffic-source-pie":()=>(<TrafficSourcePie />),
"site-metrics-sparkline":()=>(<SiteMetricsSparkline />),
"realtime-visitors-counter":()=>(<RealtimeVisitorsCounter />),
"conversion-funnel-widget":()=>(<ConversionFunnelWidget />),
"revenue-mrr-tile":()=>(<RevenueMrrTile />),
"server-uptime-bars":()=>(<ServerUptimeBars />),
"storage-quota-bar":()=>(<StorageQuotaBar />),
"deployment-status-card":()=>(<DeploymentStatusCard />),
"github-contribution-mini":()=>(<GithubContributionMini />),
"ci-pipeline-status":()=>(<CiPipelineStatus />),
"api-latency-monitor":()=>(<ApiLatencyMonitor />),
"npm-downloads-tile":()=>(<NpmDownloadsTile />),
"pull-request-queue":()=>(<PullRequestQueue />),
"env-status-switcher":()=>(<EnvStatusSwitcher />),
"stock-ticker-card":()=>(<StockTickerCard />),
"portfolio-watchlist":()=>(<PortfolioWatchlist />),
"monthly-budget-donut":()=>(<MonthlyBudgetDonut />),
"quick-currency-converter":()=>(<QuickCurrencyConverter />),
"invoice-summary-tile":()=>(<InvoiceSummaryTile />),
"subscription-renewal-card":()=>(<SubscriptionRenewalCard />),
"order-tracker-mini":()=>(<OrderTrackerMini />),
"current-weather-tile":()=>(<CurrentWeatherTile />),
"hourly-weather-strip":()=>(<HourlyWeatherStrip />),
"five-day-forecast":()=>(<FiveDayForecast />),
"air-quality-index":()=>(<AirQualityIndex />),
"sun-arc-tracker":()=>(<SunArcTracker />),
"now-playing-compact":()=>(<NowPlayingCompact />),
"audio-visualizer-tile":()=>(<AudioVisualizerTile />),
"podcast-player-card":()=>(<PodcastPlayerCard />),
"volume-eq-control":()=>(<VolumeEqControl />),
"playlist-queue-widget":()=>(<PlaylistQueueWidget />),
"step-counter-ring":()=>(<StepCounterRing />),
"sleep-stages-bar":()=>(<SleepStagesBar />),
"water-intake-tracker":()=>(<WaterIntakeTracker />),
"heart-rate-pulse":()=>(<HeartRatePulse />),
"breathing-pacer":()=>(<BreathingPacer />),
"team-presence-card":()=>(<TeamPresenceCard />),
"notifications-digest":()=>(<NotificationsDigest />),
"quick-poll-widget":()=>(<QuickPollWidget />),
"profile-stats-tile":()=>(<ProfileStatsTile />),
"ai-token-usage":()=>(<AiTokenUsage />),
"quick-ai-prompt-tile":()=>(<QuickAiPromptTile />),
"system-resources-gauges":()=>(<SystemResourcesGauges />),
"battery-devices-tile":()=>(<BatteryDevicesTile />),
"thermostat-dial":()=>(<ThermostatDial />),
"smart-light-dimmer":()=>(<SmartLightDimmer />),
"home-security-tile":()=>(<HomeSecurityTile />),
"energy-consumption-card":()=>(<EnergyConsumptionCard />),
"room-climate-grid":()=>(<RoomClimateGrid />),
"smart-plug-scenes":()=>(<SmartPlugScenes />),
"flight-boarding-tile":()=>(<FlightBoardingTile />),
"commute-eta-card":()=>(<CommuteEtaCard />),
"trip-countdown-banner":()=>(<TripCountdownBanner />),
"currency-travel-wallet":()=>(<CurrencyTravelWallet />),
"hotel-checkin-card":()=>(<HotelCheckinCard />),
"distance-compass-tile":()=>(<DistanceCompassTile />),
"color-palette-widget":()=>(<ColorPaletteWidget />),
"contrast-checker-tile":()=>(<ContrastCheckerTile />),
"typography-scale-card":()=>(<TypographyScaleCard />),
"css-shadow-lab":()=>(<CssShadowLab />),
"aspect-ratio-calc":()=>(<AspectRatioCalc />),
"creator-revenue-card":()=>(<CreatorRevenueCard />),
"live-match-scoreboard":()=>(<LiveMatchScoreboard />),
"esports-series-tracker":()=>(<EsportsSeriesTracker />),
"player-kd-stats":()=>(<PlayerKdStats />),
"server-ping-grid":()=>(<ServerPingGrid />),
"xp-level-progress":()=>(<XpLevelProgress />),
"tournament-bracket-mini":()=>(<TournamentBracketMini />),
"support-ticket-queue":()=>(<SupportTicketQueue />),
"nps-score-gauge":()=>(<NpsScoreGauge />),
"feature-flag-toggles":()=>(<FeatureFlagToggles />),
"webhook-delivery-log":()=>(<WebhookDeliveryLog />),
"active-sessions-map":()=>(<ActiveSessionsMap />),
"changelog-release-tile":()=>(<ChangelogReleaseTile />),
"flash-sale-countdown":()=>(<FlashSaleCountdown />),
"cart-summary-mini":()=>(<CartSummaryMini />),
"product-rating-breakdown":()=>(<ProductRatingBreakdown />),
"inventory-stock-alert":()=>(<InventoryStockAlert />),
"live-orders-ticker":()=>(<LiveOrdersTicker />),
"return-rate-gauge":()=>(<ReturnRateGauge />),
"coupon-redemption-card":()=>(<CouponRedemptionCard />),
"flashcard-flip-tile":()=>(<FlashcardFlipTile />),
"exam-countdown-card":()=>(<ExamCountdownCard />),
"course-progress-tracker":()=>(<CourseProgressTracker />),
"study-streak-flame":()=>(<StudyStreakFlame />),
"reading-time-tracker":()=>(<ReadingTimeTracker />),
"gpa-grade-calculator":()=>(<GpaGradeCalculator />),
"totp-2fa-code-tile":()=>(<Totp2faCodeTile />),
"password-strength-lab":()=>(<PasswordStrengthLab />),
"vpn-tunnel-switch":()=>(<VpnTunnelSwitch />),
"active-api-keys-card":()=>(<ActiveApiKeysCard />),
"threat-shield-counter":()=>(<ThreatShieldCounter />),
"session-audit-log":()=>(<SessionAuditLog />),
"db-query-latency-card":()=>(<DbQueryLatencyCard />),
"redis-cache-hit-ring":()=>(<RedisCacheHitRing />),
"docker-containers-tile":()=>(<DockerContainersTile />),
"cloud-spend-meter":()=>(<CloudSpendMeter />),
"cron-job-scheduler":()=>(<CronJobScheduler />),
"edge-region-status":()=>(<EdgeRegionStatus />),
"log-stream-mini":()=>(<LogStreamMini />),
"word-count-goal-ring":()=>(<WordCountGoalRing />),
"newsletter-growth-card":()=>(<NewsletterGrowthCard />),
"social-post-scheduler":()=>(<SocialPostScheduler />),
"markdown-live-preview":()=>(<MarkdownLivePreview />),
"seo-health-score":()=>(<SeoHealthScore />),
"bookmark-vault-tile":()=>(<BookmarkVaultTile />),
"ev-battery-range-card":()=>(<EvBatteryRangeCard />),
"tire-pressure-grid":()=>(<TirePressureGrid />),
"trip-odometer-tile":()=>(<TripOdometerTile />),
"vehicle-climate-remote":()=>(<VehicleClimateRemote />),
"charging-cost-summary":()=>(<ChargingCostSummary />),
"speedometer-arc-gauge":()=>(<SpeedometerArcGauge />),
"caffeine-intake-tracker":()=>(<CaffeineIntakeTracker />),
"macro-nutrition-rings":()=>(<MacroNutritionRings />),
"pour-over-brew-timer":()=>(<PourOverBrewTimer />),
"mood-journal-checkin":()=>(<MoodJournalCheckin />),
"plant-watering-reminder":()=>(<PlantWateringReminder />),
"fasting-window-ring":()=>(<FastingWindowRing />),
"mini-calculator-tile":()=>(<MiniCalculatorTile />),
"unit-converter-mini":()=>(<UnitConverterMini />),
"dice-coin-randomizer":()=>(<DiceCoinRandomizer />),
"qr-code-generator-tile":()=>(<QrCodeGeneratorTile />),
"white-noise-mixer":()=>(<WhiteNoiseMixer />),
"keyboard-shortcut-deck":()=>(<KeyboardShortcutDeck />),
"interactive-3d-globe":()=>(<Interactive3DGlobe />),
"3d-server-rack-tower":()=>(<ThreeDServerRackTower />),
"3d-edge-latency-radar":()=>(<ThreeDEdgeLatencyRadar />),
"3d-flight-path-globe":()=>(<ThreeDFlightPathGlobe />),
"3d-terrain-elevation-tile":()=>(<ThreeDTerrainElevationTile />),
"3d-compass-gyro-sphere":()=>(<ThreeDCompassGyroSphere />),
"3d-bar-chart-bento":()=>(<ThreeDBarChartBento />),
"3d-donut-allocation":()=>(<ThreeDDonutAllocation />),
"3d-crypto-coin-vault":()=>(<ThreeDCryptoCoinVault />),
"3d-credit-card-tilt":()=>(<ThreeDCreditCardTilt />),
"3d-wave-revenue-ribbon":()=>(<ThreeDWaveRevenueRibbon />),
"3d-portfolio-cubes":()=>(<ThreeDPortfolioCubes />),
"3d-glass-analog-clock":()=>(<ThreeDGlassAnalogClock />),
"3d-weather-sun-cloud":()=>(<ThreeDWeatherSunCloud />),
"3d-hourglass-timer":()=>(<ThreeDHourglassTimer />),
"3d-lunar-phase-orb":()=>(<ThreeDLunarPhaseOrb />),
"3d-solar-system-mini":()=>(<ThreeDSolarSystemMini />),
"3d-floating-calendar-block":()=>(<ThreeDFloatingCalendarBlock />),
"3d-ai-voice-orb":()=>(<ThreeDAiVoiceOrb />),
"3d-audio-spectrum-ring":()=>(<ThreeDAudioSpectrumRing />),
"3d-neural-node-cluster":()=>(<ThreeDNeuralNodeCluster />),
"3d-vinyl-record-player":()=>(<ThreeDVinylRecordPlayer />),
"3d-liquid-metal-blob":()=>(<ThreeDLiquidMetalBlob />),
"3d-hologram-assistant-badge":()=>(<ThreeDHologramAssistantBadge />),
"3d-mechanical-keycap":()=>(<ThreeDMechanicalKeycap />),
"3d-physics-dice-roller":()=>(<ThreeDPhysicsDiceRoller />),
"3d-rubiks-mini-cube":()=>(<ThreeDRubiksMiniCube />),
"3d-battery-capsule":()=>(<ThreeDBatteryCapsule />),
"3d-cpu-chip-die":()=>(<ThreeDCpuChipDie />),
"3d-joystick-controller":()=>(<ThreeDJoystickController />),
"3d-sneaker-turntable":()=>(<ThreeDSneakerTurntable />),
"3d-product-box-unbox":()=>(<ThreeDProductBoxUnbox />),
"3d-perfume-glass-bottle":()=>(<ThreeDPerfumeGlassBottle />),
"3d-smartwatch-showcase":()=>(<ThreeDSmartwatchShowcase />),
"3d-gift-card-prism":()=>(<ThreeDGiftCardPrism />),
"3d-badge-pass-lanyard":()=>(<ThreeDBadgePassLanyard />),
"3d-dna-double-helix":()=>(<ThreeDDnaDoubleHelix />),
"3d-atom-orbital-model":()=>(<ThreeDAtomOrbitalModel />),
"3d-black-hole-accretion":()=>(<ThreeDBlackHoleAccretion />),
"3d-satellite-orbit-tracker":()=>(<ThreeDSatelliteOrbitTracker />),
"3d-molecule-viewer":()=>(<ThreeDMoleculeViewer />),
"3d-heart-pulse-mesh":()=>(<ThreeDHeartPulseMesh />),
"3d-isometric-room-cutaway":()=>(<ThreeDIsometricRoomCutaway />),
"3d-floorplan-heatmap":()=>(<ThreeDFloorplanHeatmap />),
"3d-solar-roof-panel":()=>(<ThreeDSolarRoofPanel />),
"3d-smart-thermostat-puck":()=>(<ThreeDSmartThermostatPuck />),
"3d-wind-turbine-tile":()=>(<ThreeDWindTurbineTile />),
"3d-ev-charging-pillar":()=>(<ThreeDEvChargingPillar />),
"3d-git-branch-tree":()=>(<ThreeDGitBranchTree />),
"3d-encryption-padlock":()=>(<ThreeDEncryptionPadlock />),
"3d-database-cylinder-stack":()=>(<ThreeDDatabaseCylinderStack />),
"3d-api-packet-pipeline":()=>(<ThreeDApiPacketPipeline />),
"3d-docker-container-cubes":()=>(<ThreeDDockerContainerCubes />),
"3d-terminal-hologram-cube":()=>(<ThreeDTerminalHologramCube />),
"3d-kinetic-newton-cradle":()=>(<ThreeDKineticNewtonCradle />),
"3d-kaleidoscope-crystal":()=>(<ThreeDKaleidoscopeCrystal />),
"3d-magnetic-pin-board":()=>(<ThreeDMagneticPinBoard />),
"3d-origami-paper-plane":()=>(<ThreeDOrigamiPaperPlane />),
"3d-fidget-spinner-bearing":()=>(<ThreeDFidgetSpinnerBearing />),
"3d-lava-lamp-capsule":()=>(<ThreeDLavaLampCapsule />)
}
