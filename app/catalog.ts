import additions from "@/content/extensions.json"
import components from "@/content/component-catalog.json"
import blockCatalog from "@/content/block-catalog.json"
import primitives from "@/content/shadcn.json"
import references from "@/content/aceternity.json"
const { blocks } = blockCatalog

export type Entry = {
  slug: string
  name: string
  category: string
  block?: boolean
  control?: { label: string; value: number | string; min?: number; max?: number }
  extension?: boolean
  hero?: boolean
  description?: string
  key?: string
  url?: string
  thumbnail?: string
  command?: string
  variants?: string[]
}
export type Family = Entry & { examples: Entry[] }

// Group by the interaction a developer is looking for, independent of the registry.
const sections: Record<string, string> = {
  Buttons:
    "button button-group expandable-action-bar follow-button hold-to-confirm like-button loading-button metal-button morph-button share-button magnetic-button shimmer-button copy-button water-drop-button hover-border-gradient moving-border confetti-trigger-button split-cta-button cache-purge-pill billing-cycle-pill priority-selector-pill locale-currency-pill segmented-pill-control toggle-group-toolbar scroll-to-top-fab currency-split-pill cache-ttl-selector feature-flag-pill hmac-algo-selector http-method-pill jwt-alg-switcher openapi-verb-chip cursor-style-chip api-version-pill async-submit-button copy-markdown-button export-csv-button filter-reset-button fullscreen-toggle-pill lock-scroll-button mute-audio-button pin-item-button print-page-button refresh-data-pill theme-contrast-button archive-item-button bookmark-save-pill clone-repo-button connect-wallet-pill copy-curl-button deploy-prod-button download-json-button duplicate-row-button enable-mfa-button follow-author-pill fork-template-button invite-team-button pause-worker-button publish-package-pill rebuild-index-button resend-email-button restore-backup-button retry-webhook-button revoke-session-button share-preview-pill star-repo-pill subscribe-rss-pill sync-catalog-button test-alert-button verify-domain-button theme-toggler c007-apply-patch-btn c007-clear-cache-btn c007-copy-token-btn c007-create-branch-btn c007-deploy-edge-btn c007-export-logs-btn c007-freeze-env-btn c007-generate-key-btn c007-import-json-btn c007-run-checks-btn c008-apply-patch-btn c008-clear-cache-btn c008-copy-token-btn c008-create-branch-btn c008-deploy-edge-btn c008-export-logs-btn c008-freeze-env-btn c008-generate-key-btn c008-import-json-btn c008-run-checks-btn c009-apply-patch-btn c009-clear-cache-btn c009-copy-token-btn c009-create-branch-btn c009-deploy-edge-btn c009-export-logs-btn c009-freeze-env-btn c009-generate-key-btn c009-import-json-btn c009-run-checks-btn c010-apply-patch-btn c010-clear-cache-btn c010-copy-token-btn c010-create-branch-btn c010-deploy-edge-btn c010-export-logs-btn c010-freeze-env-btn c010-generate-key-btn c010-import-json-btn c010-run-checks-btn c011-apply-patch-btn c011-clear-cache-btn c011-copy-token-btn c011-create-branch-btn c011-deploy-edge-btn c011-export-logs-btn c011-freeze-env-btn c011-generate-key-btn c011-import-json-btn c011-run-checks-btn magnet-cta-button shiny-sweep-button bell-toggle flying-button fuse-button hold-button sling-button voice-pill press-hold-confirm",
  Cards:
    "studio-pass animatedcard beam-card spotlight-card luma-cards electric-border liquid-glass-card card-stack pin-screen receipt-printer tweet-card testimonial-deck spoiler-reveal card tilt-card scratch-card nav-list-card faq-tabs-card ai-chat-card account-access-card transfer-funds-card hover-card animated-testimonials card-hover-effect card-spotlight cards-free comet-card direction-aware-hover draggable-card evervault-card expandable-card glare-card infinite-moving-cards tooltip-card product-colorway-card currency-converter-widget rating-breakdown-card latency-sparkline-card storage-bucket-card avatar-status-card rate-limit-header-card card-flip-reveal confetti-milestone-card stat-comparison-card empty-state-action-card billing-cycle-card changelog-highlight-card cluster-node-card credit-balance-card deployment-summary-card domain-health-card feature-unlock-card integration-status-card model-latency-card release-artifact-card seat-utilization-card webhook-delivery-card agent-trace-card alert-rule-card api-client-card artifact-bundle-card audit-actor-card backup-policy-card billing-summary-card build-cache-card cdn-edge-card certificate-tls-card ci-runner-card compliance-soc2-card database-pool-card disk-volume-card email-deliverability-card feature-cohort-card gpu-cluster-card healthcheck-probe-card incident-status-card invoice-line-card job-worker-card key-vault-card llm-prompt-card log-stream-card mcp-tool-card incident-timeline-card otp-delivered-card stat-card usage-meter-card ai-model-router document-folder c007-agent-run-card c007-billing-seat-card c007-cache-node-card c007-cron-worker-card c007-db-replica-card c007-dns-zone-card c007-edge-pop-card c007-eval-suite-card c007-webhook-stat-card c007-storage-tier-card c008-agent-run-card c008-billing-seat-card c008-cache-node-card c008-cron-worker-card c008-db-replica-card c008-dns-zone-card c008-edge-pop-card c008-eval-suite-card c008-webhook-stat-card c008-storage-tier-card c009-agent-run-card c009-billing-seat-card c009-cache-node-card c009-cron-worker-card c009-db-replica-card c009-dns-zone-card c009-edge-pop-card c009-eval-suite-card c009-webhook-stat-card c009-storage-tier-card c010-agent-run-card c010-billing-seat-card c010-cache-node-card c010-cron-worker-card c010-db-replica-card c010-dns-zone-card c010-edge-pop-card c010-eval-suite-card c010-webhook-stat-card c010-storage-tier-card c011-agent-run-card c011-billing-seat-card c011-cache-node-card c011-cron-worker-card c011-db-replica-card c011-dns-zone-card c011-edge-pop-card c011-eval-suite-card c011-webhook-stat-card c011-storage-tier-card aurora-border-card glare-hover-surface border-glow curved-input elastic-slider line-sidebar liquid-drag morph-slider option-wheel pixel-card profile-card specular-button spotlight-tilt-showcase",
  "Forms & inputs":
    "angle-dial autosize-textarea cascader datetime-picker dual-range-slider floating-label-input mentions multiple-selector password-strength quantity-stepper signature-pad task-checkbox transfer-list tree-select tag-input json-input phone-input mask-input color-input login animated-switch checkbox combobox date-picker field input input-group input-otp label native-select questionnaire radio-group select slider switch textarea toggle toggle-group file-upload gooey-input placeholders-and-vanish-input signup-form cron-schedule-builder api-key-generator stepper-wizard-card password-strength-meter otp-countdown-input file-size-converter pricing-seat-slider semver-bump-picker env-var-mask slug-sanitizer-input date-range-presets regex-flag-toggles transfer-dual-list pin-code-input chip-input-tags slug-collision-checker byte-bandwidth-calculator password-entropy-gauge otp-auto-advance date-interval-picker time-duration-stepper tag-autocomplete-input file-upload-queue password-gate-modal argon2-cost-slider url-query-builder address-zip-input api-endpoint-input cron-minute-slider currency-precision-input domain-name-input duration-seconds-stepper email-domain-filter env-key-name-input git-branch-input hex-color-input ip-address-input json-key-path-input max-retries-slider numeric-range-stepper port-binding-input rate-limit-rps-slider regex-pattern-input semver-tag-input timeout-ms-slider webhook-url-input alias-domain-input app-name-input aws-region-input bucket-name-input callback-uri-input cidr-block-input commit-sha-input cron-expr-input db-schema-input docker-image-input env-prefix-input graphql-endpoint-input issuer-id-input jwt-audience-input namespace-slug-input npm-scope-input org-handle-input package-name-input redirect-path-input repo-slug-input role-name-input s3-prefix-input slack-channel-input smtp-host-input ssh-host-input table-name-input team-name-input token-label-input user-handle-input webhook-secret-input c007-api-base-input c007-branch-prefix-input c007-cname-target-input c007-cron-spec-input c007-db-port-input c007-email-sender-input c007-env-scope-input c007-npm-tag-input c007-org-slug-input c007-webhook-path-input c008-api-base-input c008-branch-prefix-input c008-cname-target-input c008-cron-spec-input c008-db-port-input c008-email-sender-input c008-env-scope-input c008-npm-tag-input c008-org-slug-input c008-webhook-path-input c009-api-base-input c009-branch-prefix-input c009-cname-target-input c009-cron-spec-input c009-db-port-input c009-email-sender-input c009-env-scope-input c009-npm-tag-input c009-org-slug-input c009-webhook-path-input c010-api-base-input c010-branch-prefix-input c010-cname-target-input c010-cron-spec-input c010-db-port-input c010-email-sender-input c010-env-scope-input c010-npm-tag-input c010-org-slug-input c010-webhook-path-input c011-api-base-input c011-branch-prefix-input c011-cname-target-input c011-cron-spec-input c011-db-port-input c011-email-sender-input c011-env-scope-input c011-npm-tag-input c011-org-slug-input c011-webhook-path-input pin-input-otp-grid jelly-radio time-wheel wake-slider number-formatter-field time-range-scrubber",
  Navigation:
    "file-tree morphing-dock speed-dial floating-pill-nav arc-list anchor-nav segmented-tabs tree-nav breadcrumb command command-search beam-search menubar navigation-menu pagination sidebar tabs floating-dock floating-navbar navbar-menu resizable-navbar command-palette-preview hotkey-cheat-sheet keyboard-shortcut-bar keyboard-chord-detector file-tree-mini tag-filter-strip shortcut-keycap-pair spotlight-command-input floating-dock-rail breadcrumb-overflow-trail progress-step-bar stepper-vertical-mini tab-underline-animated breadcrumb-dropdown-trail pagination-jump-input sidebar-collapse-toggle command-key-hint anchor-toc-list app-switcher-pill branch-dropdown-pill command-recents-bar doc-section-pager env-switcher-tabs filter-pill-group org-context-pill quick-nav-breadcrumbs step-indicator-dots tab-badge-strip workspace-rail-item api-group-tabs audit-filter-tabs billing-nav-tabs cluster-region-tabs code-lang-tabs dashboard-view-tabs docs-sidebar-group env-tab-selector issue-state-tabs log-level-tabs member-role-tabs model-tier-tabs network-proto-tabs package-pm-tabs pr-review-tabs query-mode-tabs release-channel-tabs report-range-tabs search-scope-tabs settings-section-tabs bubble-menu card-nav dock-magnify overflow-list c007-audit-scope-tabs c007-build-env-tabs c007-cluster-zone-tabs c007-docs-track-tabs c007-log-source-tabs c007-metric-span-tabs c007-model-mode-tabs c007-queue-state-tabs c007-repo-view-tabs c007-settings-group-tabs c008-audit-scope-tabs c008-build-env-tabs c008-cluster-zone-tabs c008-docs-track-tabs c008-log-source-tabs c008-metric-span-tabs c008-model-mode-tabs c008-queue-state-tabs c008-repo-view-tabs c008-settings-group-tabs c009-audit-scope-tabs c009-build-env-tabs c009-cluster-zone-tabs c009-docs-track-tabs c009-log-source-tabs c009-metric-span-tabs c009-model-mode-tabs c009-queue-state-tabs c009-repo-view-tabs c009-settings-group-tabs c010-audit-scope-tabs c010-build-env-tabs c010-cluster-zone-tabs c010-docs-track-tabs c010-log-source-tabs c010-metric-span-tabs c010-model-mode-tabs c010-queue-state-tabs c010-repo-view-tabs c010-settings-group-tabs c011-audit-scope-tabs c011-build-env-tabs c011-cluster-zone-tabs c011-docs-track-tabs c011-log-source-tabs c011-metric-span-tabs c011-model-mode-tabs c011-queue-state-tabs c011-repo-view-tabs c011-settings-group-tabs steps-progress-rail speed-dial-radial chip-filter-bar collapsible-tree-panel gooey-nav staggered-menu anchor-scroll-spy",
  Feedback:
    "alert confetti-cannon feedback notification-bell reaction-bar scroll-progress skeleton-reveal spinner status-badge text-states test-results toast-stack undo-pill star-rating empty progress skeleton toast image-generation-loader multi-step-loader sticky-banner scroll-depth-tracker countdown-timer-pill release-status-pill webhook-signature-badge reading-time-badge http-status-badge jwt-expiry-countdown viewport-breakpoint-pill webhook-event-chip toast-position-picker skeleton-layout-switcher rating-emoji-feedback collapsible-alert-banner skeleton-card-grid status-heartbeat-dot notification-badge-counter toast-action-preview banner-countdown-strip skeleton-profile-row uptime-sla-badge ci-pipeline-steps webhook-retry-badge k8s-pod-status-pill markdown-callout-preview oauth-pkce-badge s3-presigned-pill saml-assertion-badge semver-prerelease-pill ssh-cipher-badge tls-version-pill webhook-backoff-pill zero-trust-posture-pill accessibility-aria-badge transition-duration-pill alert-inline-hint build-stage-badge connection-ping-pill quota-warning-pill rate-throttle-badge save-draft-indicator scan-progress-pill sync-status-chip test-pass-badge validation-check-pill a11y-contrast-badge api-deprecation-pill auth-session-pill backup-verify-badge build-bundle-badge cache-warm-pill canary-health-pill ci-lint-badge cors-preflight-badge cron-next-badge db-pool-badge deploy-preview-pill dns-dnssec-badge drift-check-pill email-spf-badge eslint-ts-badge gdpr-residency-pill hmac-verify-pill index-sync-badge license-mit-badge loading-overlay result-state pixel-keycap-row c007-api-health-pill c007-build-cache-pill c007-cert-expiry-pill c007-checksum-ok-pill c007-deploy-gate-pill c007-lint-clean-pill c007-mfa-active-pill c007-rate-ok-pill c007-slo-budget-pill c007-sync-ready-pill c008-api-health-pill c008-build-cache-pill c008-cert-expiry-pill c008-checksum-ok-pill c008-deploy-gate-pill c008-lint-clean-pill c008-mfa-active-pill c008-rate-ok-pill c008-slo-budget-pill c008-sync-ready-pill c009-api-health-pill c009-build-cache-pill c009-cert-expiry-pill c009-checksum-ok-pill c009-deploy-gate-pill c009-lint-clean-pill c009-mfa-active-pill c009-rate-ok-pill c009-slo-budget-pill c009-sync-ready-pill c010-api-health-pill c010-build-cache-pill c010-cert-expiry-pill c010-checksum-ok-pill c010-deploy-gate-pill c010-lint-clean-pill c010-mfa-active-pill c010-rate-ok-pill c010-slo-budget-pill c010-sync-ready-pill c011-api-health-pill c011-build-cache-pill c011-cert-expiry-pill c011-checksum-ok-pill c011-deploy-gate-pill c011-lint-clean-pill c011-mfa-active-pill c011-rate-ok-pill c011-slo-budget-pill c011-sync-ready-pill rating-precision-stars ai-reasoning-steps result-status-banner linear-buffer-progress swipe-toast warm-tooltip circular-countdown-ring",
  Overlays:
    "animateddrawer guided-tour profile video-dialog alert-dialog context-menu dialog drawer dropdown-menu popover sheet tooltip animated-modal following-pointer link-preview drawer-slide-panel popover-filter-menu drawer-backdrop-preview modal-confirm-danger popover-color-grid tooltip-shortcut-badge context-menu-preview command-modal-trigger confirm-action-popover detail-sheet-trigger hover-preview-badge quick-edit-popover share-link-popover shortcut-help-modal tooltip-info-chip action-sheet-trigger audit-detail-drawer column-picker-popover confirm-delete-modal date-popover-trigger env-import-modal export-options-menu filter-builder-popover help-shortcuts-drawer invite-member-modal json-raw-modal key-rotate-dialog notifications-popover profile-menu-popover quick-create-modal c007-audit-modal-btn c007-branch-sheet-btn c007-columns-popover-btn c007-confirm-purge-btn c007-create-key-dialog c007-export-drawer-btn c007-filter-menu-btn c007-invite-dialog-btn c007-json-viewer-modal c007-token-scope-popover c008-audit-modal-btn c008-branch-sheet-btn c008-columns-popover-btn c008-confirm-purge-btn c008-create-key-dialog c008-export-drawer-btn c008-filter-menu-btn c008-invite-dialog-btn c008-json-viewer-modal c008-token-scope-popover c009-audit-modal-btn c009-branch-sheet-btn c009-columns-popover-btn c009-confirm-purge-btn c009-create-key-dialog c009-export-drawer-btn c009-filter-menu-btn c009-invite-dialog-btn c009-json-viewer-modal c009-token-scope-popover c010-audit-modal-btn c010-branch-sheet-btn c010-columns-popover-btn c010-confirm-purge-btn c010-create-key-dialog c010-export-drawer-btn c010-filter-menu-btn c010-invite-dialog-btn c010-json-viewer-modal c010-token-scope-popover c011-audit-modal-btn c011-branch-sheet-btn c011-columns-popover-btn c011-confirm-purge-btn c011-create-key-dialog c011-export-drawer-btn c011-filter-menu-btn c011-invite-dialog-btn c011-json-viewer-modal c011-token-scope-popover spotlight-action-drawer sheet-filter-panel",
  "Data display":
    "animatedchart data-table dotted-map icon-cloud infinite-scroll kanban number-ticker qr-code recent-activity scheduler calendar chart table world-map timeline token-usage-meter timezone-overlap-strip dns-propagation-badge cron-next-runs metric-delta-chip status-uptime-bars cpu-memory-gauge radial-gauge-meter sparkline-stat-tile number-counter-ticker timeline-activity-feed timestamp-epoch-converter percent-allocation-bar progress-ring-stat sparkline-area-mini bar-chart-stacked-mini donut-allocation-ring heatmap-calendar-strip kpi-target-progress latency-region-pill api-quota-pill binary-search-visualizer contribution-graph dot-matrix-clock heap-explorer interval-merger number-formatter particle-chart rolling-counter state-machine-explorer descriptions-list dns-txt-preview graphql-depth-meter port-protocol-badge redis-ttl-badge sql-join-visualizer user-agent-parser-pill active-users-ticker bandwidth-usage-bar cache-hit-ratio-pill conversion-rate-chip cpu-thread-bars error-rate-sparkpill memory-heap-pill queue-backlog-counter replica-sync-pill request-throughput-tile storage-iops-meter uptime-days-badge active-connections-gauge api-latency-p50-bar api-latency-p99-bar build-duration-meter cache-memory-meter concurrent-builds-bar daily-events-meter db-connections-meter disk-iops-gauge egress-gb-meter eval-pass-meter gpu-vram-meter index-coverage-bar monthly-seats-meter network-rx-meter network-tx-meter queue-depth-meter rag-recall-meter retry-success-meter storage-quota-meter test-coverage-meter token-throughput-meter uptime-percent-meter webhook-rate-meter worker-cpu-meter c007-batch-size-meter c007-cache-ttl-meter c007-concurrency-meter c007-cpu-limit-meter c007-egress-cap-meter c007-eval-score-meter c007-memory-cap-meter c007-queue-limit-meter c007-replica-count-meter c007-timeout-budget-meter c008-batch-size-meter c008-cache-ttl-meter c008-concurrency-meter c008-cpu-limit-meter c008-egress-cap-meter c008-eval-score-meter c008-memory-cap-meter c008-queue-limit-meter c008-replica-count-meter c008-timeout-budget-meter c009-batch-size-meter c009-cache-ttl-meter c009-concurrency-meter c009-cpu-limit-meter c009-egress-cap-meter c009-eval-score-meter c009-memory-cap-meter c009-queue-limit-meter c009-replica-count-meter c009-timeout-budget-meter c010-batch-size-meter c010-cache-ttl-meter c010-concurrency-meter c010-cpu-limit-meter c010-egress-cap-meter c010-eval-score-meter c010-memory-cap-meter c010-queue-limit-meter c010-replica-count-meter c010-timeout-budget-meter c011-batch-size-meter c011-cache-ttl-meter c011-concurrency-meter c011-cpu-limit-meter c011-egress-cap-meter c011-eval-score-meter c011-memory-cap-meter c011-queue-limit-meter c011-replica-count-meter c011-timeout-budget-meter ring-progress-segments descriptions-bordered-grid user-persona-badge statistic-countdown-tile circular-meter-gauge stacked-feed-timeline watermark-stamp-card sparkline-bar-matrix",
  "Text & code":
    "code-compare kbd-key kbd code-block typography canvas-text colourful-text container-text-flip encrypted-text flip-words true-focus falling-text circular-text split-flap scrambled-text fuzzy-text ascii-art hero-highlight keyboard layout-text-flip pointer-highlight squiggly-text terminal text-flipping-board word-blur-reveal text-hover-effect text-reveal-card typewriter-effect regex-tester-card jwt-token-decoder git-branch-badge environment-diff-card sql-query-pill ip-subnet-calculator markdown-toolbar-mini json-path-explorer semver-range-checker base64-codec-pill copy-command-bar font-scale-preview hash-checksum-pill markdown-badge-preview typing-effect-headline copy-snippet-inline kbd-shortcut-hint cron-expression-parser jwt-claims-viewer http-header-editor uuid-v4-generator semver-diff-badge markdown-table-builder json-schema-preview regex-match-highlighter git-commit-pill pr-status-pill docker-port-badge env-diff-indicator ascii-ripple bending-marquee cursor-text domino-lettering elastic-lettering glitch-text glyph-lottery gravity-letters highlighter-text luminous-type mesh-lettering orbital-type particle-text ribbon-type rising-ink shatter-type signal-type smoke-type speeding-text staggered-text sticker-text stipple-type text-effects text-morph typographic-wall vapor-type wave-lettering code-morph depth-text echo-text fold-text gradient-text-motion masked-heading scroll-float-text tech-text text-pressure variable-proximity warp-text rich-text-toolbar aes-key-generator base32-secret-badge cidr-overlap-checker cors-origin-pill csp-directive-builder ed25519-key-pill ip-v6-shortener json-bigint-badge ldap-dn-parser mime-type-lookup protobuf-field-pill regex-anchor-helper toml-key-preview xml-tag-formatter yaml-indent-checker font-weight-stepper letter-spacing-slider line-height-preview spacing-rem-converter text-truncate-preview code-diff-stat-pill curl-method-snippet env-badge-prefix eslint-rule-pill git-tag-badge graphql-op-pill json-size-badge npm-pkg-version-pill sql-index-badge ts-strict-badge ast-node-badge cli-flag-chip css-var-token docker-layer-chip env-example-line esm-export-pill git-rebase-pill http-cache-header json-path-chip k8s-label-chip makefile-target-pill mdx-frontmatter-chip npm-script-pill openapi-ref-chip postgres-type-chip prisma-relation-pill regex-group-chip rust-crate-badge sql-cte-chip zod-schema-pill c007-cli-command-chip c007-curl-header-chip c007-env-var-chip c007-git-ref-chip c007-graphql-type-chip c007-http-status-chip c007-json-type-chip c007-regex-token-chip c007-sql-clause-chip c007-ts-utility-chip c008-cli-command-chip c008-curl-header-chip c008-env-var-chip c008-git-ref-chip c008-graphql-type-chip c008-http-status-chip c008-json-type-chip c008-regex-token-chip c008-sql-clause-chip c008-ts-utility-chip c009-cli-command-chip c009-curl-header-chip c009-env-var-chip c009-git-ref-chip c009-graphql-type-chip c009-http-status-chip c009-json-type-chip c009-regex-token-chip c009-sql-clause-chip c009-ts-utility-chip c010-cli-command-chip c010-curl-header-chip c010-env-var-chip c010-git-ref-chip c010-graphql-type-chip c010-http-status-chip c010-json-type-chip c010-regex-token-chip c010-sql-clause-chip c010-ts-utility-chip c011-cli-command-chip c011-curl-header-chip c011-env-var-chip c011-git-ref-chip c011-graphql-type-chip c011-http-status-chip c011-json-type-chip c011-regex-token-chip c011-sql-clause-chip c011-ts-utility-chip snippet-copy-pill spotlight-text-reveal spoiler-collapse-box kbd-combo-badge decipher-text-badge curved-loop rotating-text scroll-reveal stroke-text text-loop text-type scramble-headline",
  Media:
    "album-rail bend-gallery circle-gallery circle-stack orbiting-circles page-flip story-player voice-visualizer avatar-stack avatar badge device-frame glass-flow imagepreview marquee aspect-ratio carousel apple-cards-carousel chromatic-image compare focus-cards images-badge images-slider lens parallax-hero-images parallax-scroll pixelated-canvas webcam-pixel-grid aspect-ratio-previewer pixel-grid-avatar audio-waveform-mini countdown-progress-ring avatar-group-stack image-zoom-loupe file-dropzone-mini image-aspect-cropper video-chapter-scrubber audio-volume-eq avatar-ring-badge transform-rotate-dial audio-bitrate-pill avatar-initials-pill frame-rate-selector image-format-pill media-zoom-stepper video-resolution-pill audio-codec-pill avatar-status-dot canvas-dpi-badge icon-size-preview image-blurhash-pill lottie-speed-pill svg-viewbox-chip thumbnail-ratio-chip video-bitrate-pill waveform-peak-chip audio-player-studio compare-slider constellation-gallery draggable-grid elastic-reel accordion-gallery image-morph-carousel c007-aspect-chip c007-audio-sample-chip c007-avatar-size-chip c007-dpi-scale-chip c007-image-fit-chip c007-video-codec-chip c008-aspect-chip c008-audio-sample-chip c008-avatar-size-chip c008-dpi-scale-chip c008-image-fit-chip c008-video-codec-chip c009-aspect-chip c009-audio-sample-chip c009-avatar-size-chip c009-dpi-scale-chip c009-image-fit-chip c009-video-codec-chip c010-aspect-chip c010-audio-sample-chip c010-avatar-size-chip c010-dpi-scale-chip c010-image-fit-chip c010-video-codec-chip c011-aspect-chip c011-audio-sample-chip c011-avatar-size-chip c011-dpi-scale-chip c011-image-fit-chip c011-video-codec-chip orbit-icon-ring flex-carousel glass-icons glass-surface",
  Backgrounds:
    "aurora aurora-background background-beams background-beams-with-collision background-boxes background-cubes-grid background-gradient background-gradient-animation background-lines background-ripple-effect cloud-shader dither-shader dotted-glow-background grid-and-dot-backgrounds interactive-grid noise-background shooting-stars-and-stars-background spotlight spotlight-new terminal-rain neural-web pixel-matrix warp-tunnel starfield-cosmos glyph-field glass-coins cosmic-orb vortex wavy-background glass-tiles metallic-swirl momentum-swirl spectral-clouds stipple-gradient spectral-tiles meteors-hero-card balatro crtwarp color-bends dark-veil dot-field dot-grid evil-eye faulty-terminal ferrofluid floating-lines flux-lines galaxy ghost-fibers gradient-ascii gradient-blinds gradient-waves grainient grid-distortion grid-motion grid-scan heatwave holo-mosaic iridescence letter-glitch light-pillar light-rays lightfall lightning line-spiral line-waves liquid-chrome liquid-ether magic-rings magnet-lines micro-slats molten-metal neon-glyphs particle-rays pattern-waves pixel-blast pixel-snow plasma plasma-wave prismatic-burst ripple-grid scanner shape-grid shape-waves side-rays silk sliced-waves soft-aurora threads topography web-threads",
  Effects:
    "animated-beam blur-highlight border-beam cipher-reveal click-spark floating-indicator glass-keys ghost-type progressive-blur tessera-trail swipe-to-delete watermark ascii-art canvas-reveal-effect container-cover container-scroll-animation glowing-effect glowing-stars-effect google-gemini-effect hero-parallax lamp-effect liquid-glass macbook-scroll meteors scales sparkles sticky-scroll parallax-pills pixel-transition metallic-paint image-trail-reveal svg-mask-effect tracing-beam antigravity-field blur-fade chroma-grid cool-mode-burst cursor-suite dither-veil flow-ribbons image-trail laser-flow luminous-cursor noise-overlay preloader-suite scroll-velocity shader-reveal shape-blur shuffle-reveal sticker-peel text-cursor-trail animated-content blob-cursor crosshair cursor-grid elastic-mesh electric-logo fade-content ghost-cursor glow-cursor gradual-blur halftone-reveal logo-loop meta-balls neon-logo orbit-images pixel-swap pixel-trail ripple-distortion scroll-expand splash-cursor star-border strands swarm-cursor target-cursor activity-ribbon agent-gate agent-relay branched-menu call-chip chapter-rail code-slots comet-dial context-meter dodge-field focus-lens folder-float ghost-complete glide-select key-reveal lattice-loader mention-deck peek-rating pin-cluster pulse-heart refine-frame rewrite-diff rubber-segment scrub-field shredder signal-orb slide-commit slosh-gauge source-stack spring-check squish-switch status-mark swipe-row tear-ticket thought-line trim-range confetti-milestone-banner",
  Layout:
    "notch accordion collapsible direction item resizable scroll-area masonry-grid separator bento-grid feature-sections-free hero-sections-free layout-grid accordion-faq-compact split-pane-resizer box-sizing-toggle breakpoint-grid-overlay display-flex-aligner grid-columns-picker overflow-clip-toggle position-sticky-pill z-index-layer-stack aspect-box-preview container-max-width flex-gap-stepper padding-scale-pill section-divider-label stack-direction-toggle bento-span-chip container-gutter-pill drawer-width-chip grid-auto-fit-pill header-height-pill modal-size-chip sidebar-width-pill spacing-token-pill sticky-offset-chip viewport-safe-area aura-blob aurora-blur chroma-waves glowing-ridges gradient-bars grain-wave liquid-bars rubber-fluid aurora-beam axial-beam dappled-light eclipse flame-paths horizon-bloom light-droplets neon-reveal radar-sweep animated-list instrument-dial c007-container-pad-chip c007-grid-cols-chip c007-panel-split-chip c007-radius-token-chip c007-stack-gap-chip c008-container-pad-chip c008-grid-cols-chip c008-panel-split-chip c008-radius-token-chip c008-stack-gap-chip c009-container-pad-chip c009-grid-cols-chip c009-panel-split-chip c009-radius-token-chip c009-stack-gap-chip c010-container-pad-chip c010-grid-cols-chip c010-panel-split-chip c010-radius-token-chip c010-stack-gap-chip c011-container-pad-chip c011-grid-cols-chip c011-panel-split-chip c011-radius-token-chip c011-stack-gap-chip resizable-split-pane stacked-avatar-list stacked-activity-feed",
  Messaging:
    "metal-prompt-bar attachment bubble checkpoint-banner marker message message-scroller trace stack-trace subagent-card mention-user-chip chat-typing-status message-reaction-chip read-receipt-pill thread-reply-counter chat-attachment-chip chat-citation-pill chat-model-badge chat-slash-hint inbox-unread-pill mention-channel-chip notification-digest-chip presence-count-chip c007-channel-tag-chip c007-mention-role-chip c007-reply-status-chip c007-stream-chunk-chip c008-channel-tag-chip c008-mention-role-chip c008-reply-status-chip c008-stream-chunk-chip c009-channel-tag-chip c009-mention-role-chip c009-reply-status-chip c009-stream-chunk-chip c010-channel-tag-chip c010-mention-role-chip c010-reply-status-chip c010-stream-chunk-chip c011-channel-tag-chip c011-mention-role-chip c011-reply-status-chip c011-stream-chunk-chip ai-token-budget-bar ai-prompt-presets-bar",
  Colors:
    "color-wheel color-contrast-checker color-palette-extractor gradient-angle-dial color-blindness-preview css-shadow-generator border-radius-inspector color-swatch-picker hex-rgb-converter css-grid-gap-tester tailwind-color-matcher animation-easing-curve backdrop-blur-slider border-style-switcher color-contrast-pill opacity-alpha-slider ring-offset-preview shadow-elevation-picker color-hue-slider color-lightness-slider color-saturation-slider gradient-stop-pill palette-token-chip surface-elevation-chip theme-accent-dot wcag-level-badge accent-indigo-swatch accent-emerald-swatch accent-amber-swatch accent-rose-swatch neutral-zinc-scale semantic-border-token semantic-muted-token surface-glass-chip token-oklch-preview accent-sky-swatch accent-violet-swatch accent-cyan-swatch accent-teal-swatch accent-slate-swatch c007-brand-hue-chip c007-status-green-chip c007-status-amber-chip c007-status-rose-chip c007-surface-tint-chip c008-brand-hue-chip c008-status-green-chip c008-status-amber-chip c008-status-rose-chip c008-surface-tint-chip c009-brand-hue-chip c009-status-green-chip c009-status-amber-chip c009-status-rose-chip c009-surface-tint-chip c010-brand-hue-chip c010-status-green-chip c010-status-amber-chip c010-status-rose-chip c010-surface-tint-chip c011-brand-hue-chip c011-status-green-chip c011-status-amber-chip c011-status-rose-chip c011-surface-tint-chip hex-swatch-selector",
  "3D":
    "3d-globe globe-3d github-globe 3d-marquee 3d-pin 3d-letter-swap 3d-text-reveal credit-card-3d spin-viewer-3d text-cube lanyard model-viewer fluid-glass dome-gallery flying-posters circular-gallery infinite-menu cubes ballpit antigravity crystalized-ball prism orb shader-beams hyperspeed light-tunnel asciitext tilted-card flip-card holo-card reflective-card depth-carousel circular-carousel kinetic-carousel card-deck-stack card-swap scroll-stack drift-wall infinite-spiral fold-send paper-crumple acid-squares aero-shards split-flap-text magic-bento perspective-grid-tile",
}
export const categories = Object.keys(sections)
export const blockCategories = ["AI assistants", "Charts", "Tables", "Pricing", "Footers", "Empty states"]
const blockNames: Record<string, string> = {
  "ai-assistants": "AI assistants",
  "empty-states": "Empty states",
}
function group(slug: string) {
  if (slug === "badge") return "Media"
  if (slug === "shadcn-badge" || slug === "shadcn-alert") return "Feedback"
  return (
    categories.find((key) => sections[key].split(" ").includes(slug.replace(/^(ace-|shadcn-)/, ""))) ||
    "Layout"
  )
}

const originalBackgrounds = new Set(["aura-blob", "axial-beam", "aurora-beam", "aurora-blur", "chroma-waves", "cloud-atlas", "dappled-light", "eclipse", "flame-paths", "glowing-ridges", "gradient-bars", "grain-wave", "horizon-bloom", "interactive-grid", "light-droplets", "liquid-bars", "neon-reveal", "radar-sweep", "rubber-fluid", "glass-tiles", "metallic-swirl", "momentum-swirl", "spectral-clouds", "stipple-gradient", "spectral-tiles", "terminal-rain", "neural-web", "pixel-matrix", "warp-tunnel", "starfield-cosmos", "glyph-field", "glass-coins", "cosmic-orb"])
const originalComponents = new Set(["number-formatter-field", "spotlight-action-drawer", "watermark-stamp-card", "anchor-scroll-spy", "sparkline-bar-matrix", "time-range-scrubber", "circular-countdown-ring", "press-hold-confirm", "sheet-filter-panel", "spotlight-tilt-showcase", "confetti-milestone-banner", "scramble-headline", "perspective-grid-tile", "stacked-activity-feed", "ai-prompt-presets-bar", "ai-source-pill-list", "faq-accordion-plus", "tracing-beam-article", "card-spotlight-grid", "bounce-cards-fan", "falling-text-physics", "iphone-mockup-frame", "safari-browser-frame", "scratch-to-reveal", "bottom-navigation-bar", "floating-label-field", "watermark-layer", "empty-result-illustration", "swatch-palette-strip", "year-picker-grid", "user-profile-popover", "code-diff-inline", "stats-row-band", "spotlight-hero-badge", "wobble-tilt-card", "gradient-mesh-text", "text-highlighter-marker", "border-beam-card", "meteors-card", "stepper-dots-mobile", "skeleton-shimmer-card", "popconfirm-inline", "statistic-trend-card", "chip-group-filter", "month-picker-grid", "ai-thinking-accordion", "notification-bell-popover", "lamp-header-glow", "floating-dock-bar", "count-up-stat", "blur-text-entrance", "cool-mode-particles", "typing-animation-text", "spotlight-command-modal", "pagination-compact-bar", "collapse-accordion-panel", "avatar-badge-indicator", "speed-dial-fab", "rating-half-stars", "segmented-input-otp", "slide-over-drawer", "stacked-avatars-status", "breadcrumbs-overflow", "split-action-button", "status-ribbon-badge", "segmented-progress-bar", "multi-select-pills", "password-rules-input", "word-blur-reveal", "moving-border-button", "glare-hover-card", "decrypted-text", "true-focus-text", "pulsating-button", "dot-pattern-surface", "voice-waveform-bar", "pricing-tier-toggle", "autocomplete-combobox", "masonry-cards", "anchor-toc", "statistic-countdown", "number-formatter-input", "dropzone-uploader", "lens-magnifier", "direction-aware-card", "word-rotate", "animated-circular-progress", "retro-grid", "magnet-wrapper", "shiny-text", "bento-feature-tile", "command-palette-bar", "toggle-button-group", "timeline-feed", "result-status-card", "rate-feedback", "tree-select-dropdown", "tags-input-field", "angle-knob", "stepper-wizard", "gradient-border-card", "split-text-reveal", "scroll-velocity-text", "interactive-grid-pattern", "marquee-strip", "number-ticker-pad", "heatmap-matrix", "snippet-command-box", "confetti-burst-trigger", "spotlight-reveal-card", "circular-text-ring", "tilted-scroll-card", "snackbar-queue", "sparkline-trend", "speed-gauge", "descriptions-grid", "qr-code-card", "cascader-select", "json-input-editor", "spoiler-toggle", "mentions-input", "tour-spotlight", "particle-agent", "lamplight-reveal", "proximity-dock", "decay-card", "flowing-menu", "glyph-matrix", "hexagon-pattern", "morphing-text", "warp-background", "segmented-control", "ring-progress", "hue-slider", "alpha-slider", "image-morph-carousel", "document-folder", "accordion-gallery", "card-nav", "bubble-menu", "masked-heading", "echo-text", "fold-text", "tech-text", "depth-text", "warp-text", "shuffle-reveal", "variable-proximity", "text-pressure", "text-cursor-trail", "scroll-float-text", "gradient-text-motion", "antigravity-field", "laser-flow", "rolling-counter", "luminous-cursor", "dither-veil", "flow-ribbons", "noise-overlay", "shape-blur", "chroma-grid", "sticker-peel", "heap-explorer", "state-machine-explorer", "interval-merger", "binary-search-visualizer", "file-tree", "stack-trace", "test-results", "subagent-card", "angle-dial", "cascader", "mentions", "transfer-list", "tree-select", "guided-tour", "checkpoint-banner", "qr-code", "watermark", "floating-indicator", "color-wheel", "scheduler", "scroll-progress", "code-compare", "animated-beam", "bento-grid", "border-beam", "marquee", "progressive-blur", "device-frame", "video-dialog", "dotted-map", "icon-cloud", "confetti-cannon", "voice-visualizer", "signature-pad", "morphing-dock", "story-player", "page-flip", "magnetic-button", "evervault-card", "sticky-banner", "link-preview", "pin-screen", "receipt-printer tweet-card testimonial-deck spoiler-reveal", "cursor-suite", "shader-reveal", "tracing-beam", "globe-3d", "animated-list", "card-stack", "code-morph preloader-suite loading-overlay overflow-list theme-toggler", "descriptions-list dot-matrix-clock compare-slider constellation-gallery draggable-grid elastic-reel number-formatter contribution-graph stat-card dock-magnify cool-mode-burst highlighter-text otp-delivered-card incident-timeline-card pixel-keycap-row usage-meter-card credit-card-3d spin-viewer-3d particle-chart audio-player-studio rich-text-toolbar password-gate-modal ai-model-router file-upload-queue metric-ring spark-bar latency-badge uptime-strip quota-meter funnel-steps heatmap-row status-pulse changelog-badge version-pill region-latency token-counter cost-ticker bandwidth-gauge sla-indicator scorecard-tile trend-sparkline allocation-bar comparison-pill milestone-flag audit-hash-pill queue-depth-tile cache-hit-badge error-budget-bar throughput-chip glow-pill-button hold-progress-button split-action-button copy-chip-button magnetic-icon-button pulse-cta-button slide-reveal-button confirm-inline-button shortcut-button dock-trigger-button toggle-chip reaction-counter-pill share-popover-trigger download-progress-button bookmark-toggle-button refresh-spin-button expand-chevron-button filter-clear-button preview-mode-button run-action-button slider-with-ticks range-bracket-input currency-amount-input percent-stepper search-filter-bar cron-preset-picker duration-picker timezone-selector rating-emoji-bar segmented-scale slug-preview-input regex-tester-input opacity-slider font-size-stepper aspect-ratio-picker hotkey-recorder port-number-input env-pair-input ip-cidr-input email-chip-input radius-picker spacing-scale-picker sort-direction-select date-preset-pills visibility-radio-cards step-rail vertical-tab-list command-shortcut-hint page-header-bar filter-tab-strip env-badge-switcher branch-selector workspace-pill quick-jump-menu pagination-compact doc-pager status-filter-pills breadcrumb-compact rail-icon-button anchor-pill-row mode-switch-tabs tenant-context-bar back-to-top-pill tree-branch-item tab-overflow-bar bento-metric-card feature-icon-card pricing-tier-card testimonial-quote-card author-byline-card changelog-entry-card integration-tile template-preview-card prompt-chip-card callout-banner empty-hint-box skeleton-list-row avatar-presence-ring verified-seal tier-crown-badge gradient-underline-text highlight-marker-text code-inline-pill kbd-combo ripple-surface beam-divider spotlight-header reveal-curtain tilt-badge glass-pill-container neon-divider scanline-frame terminal-prompt-line diff-line-preview json-key-badge cron-expression-badge hash-truncate-pill uuid-copy-pill ip-address-chip grid-dot-panel", "result-state", "speed-dial", "masonry-grid", "tag-input", "text-effects flip-words true-focus falling-text circular-text split-flap scrambled-text fuzzy-text ascii-art blur-fade scroll-velocity macbook-scroll hero-parallax sticky-scroll parallax-pills pixel-transition metallic-paint image-trail", "spotlight-card luma-cards electric-border liquid-glass-card", "instrument-dial", "shimmer-button", "tweet-card", "blur-fade", "scroll-velocity", "macbook-scroll", "hero-parallax", "testimonial-deck", "sticky-scroll parallax-pills pixel-transition metallic-paint image-trail", "floating-pill-nav arc-list", "flip-words true-focus falling-text circular-text split-flap scrambled-text fuzzy-text ascii-art", "compare-slider", "json-input", "copy-button", "spoiler-reveal", "dot-matrix-clock", "constellation-gallery", "draggable-grid", "elastic-reel", "luma-cards", "arc-list", "parallax-pills", "preloader-suite", "electric-border liquid-glass-card", "true-focus", "falling-text", "circular-text split-flap scrambled-text fuzzy-text ascii-art", "pixel-transition metallic-paint image-trail", "number-formatter contribution-graph stat-card dock-magnify cool-mode-burst highlighter-text otp-delivered-card incident-timeline-card pixel-keycap-row usage-meter-card credit-card-3d spin-viewer-3d particle-chart audio-player-studio rich-text-toolbar password-gate-modal ai-model-router file-upload-queue metric-ring spark-bar latency-badge uptime-strip quota-meter funnel-steps heatmap-row status-pulse changelog-badge version-pill region-latency token-counter cost-ticker bandwidth-gauge sla-indicator scorecard-tile trend-sparkline allocation-bar comparison-pill milestone-flag audit-hash-pill queue-depth-tile cache-hit-badge error-budget-bar throughput-chip glow-pill-button hold-progress-button split-action-button copy-chip-button magnetic-icon-button pulse-cta-button slide-reveal-button confirm-inline-button shortcut-button dock-trigger-button toggle-chip reaction-counter-pill share-popover-trigger download-progress-button bookmark-toggle-button refresh-spin-button expand-chevron-button filter-clear-button preview-mode-button run-action-button slider-with-ticks range-bracket-input currency-amount-input percent-stepper search-filter-bar cron-preset-picker duration-picker timezone-selector rating-emoji-bar segmented-scale slug-preview-input regex-tester-input opacity-slider font-size-stepper aspect-ratio-picker hotkey-recorder port-number-input env-pair-input ip-cidr-input email-chip-input radius-picker spacing-scale-picker sort-direction-select date-preset-pills visibility-radio-cards step-rail vertical-tab-list command-shortcut-hint page-header-bar filter-tab-strip env-badge-switcher branch-selector workspace-pill quick-jump-menu pagination-compact doc-pager status-filter-pills breadcrumb-compact rail-icon-button anchor-pill-row mode-switch-tabs tenant-context-bar back-to-top-pill tree-branch-item tab-overflow-bar bento-metric-card feature-icon-card pricing-tier-card testimonial-quote-card author-byline-card changelog-entry-card integration-tile template-preview-card prompt-chip-card callout-banner empty-hint-box skeleton-list-row avatar-presence-ring verified-seal tier-crown-badge gradient-underline-text highlight-marker-text code-inline-pill kbd-combo ripple-surface beam-divider spotlight-header reveal-curtain tilt-badge glass-pill-container neon-divider scanline-frame terminal-prompt-line diff-line-preview json-key-badge cron-expression-badge hash-truncate-pill uuid-copy-pill ip-address-chip grid-dot-panel", "loading-overlay", "overflow-list theme-toggler", "phone-input", "mask-input", "color-input", "theme-toggler", "anchor-nav", "segmented-tabs", "split-flap", "liquid-glass-card", "metallic-paint", "scrambled-text", "fuzzy-text", "image-trail", "", "ascii-art", "contribution-graph", "stat-card dock-magnify cool-mode-burst highlighter-text otp-delivered-card incident-timeline-card pixel-keycap-row usage-meter-card credit-card-3d spin-viewer-3d particle-chart audio-player-studio rich-text-toolbar password-gate-modal ai-model-router file-upload-queue metric-ring spark-bar latency-badge uptime-strip quota-meter funnel-steps heatmap-row status-pulse changelog-badge version-pill region-latency token-counter cost-ticker bandwidth-gauge sla-indicator scorecard-tile trend-sparkline allocation-bar comparison-pill milestone-flag audit-hash-pill queue-depth-tile cache-hit-badge error-budget-bar throughput-chip glow-pill-button hold-progress-button split-action-button copy-chip-button magnetic-icon-button pulse-cta-button slide-reveal-button confirm-inline-button shortcut-button dock-trigger-button toggle-chip reaction-counter-pill share-popover-trigger download-progress-button bookmark-toggle-button refresh-spin-button expand-chevron-button filter-clear-button preview-mode-button run-action-button slider-with-ticks range-bracket-input currency-amount-input percent-stepper search-filter-bar cron-preset-picker duration-picker timezone-selector rating-emoji-bar segmented-scale slug-preview-input regex-tester-input opacity-slider font-size-stepper aspect-ratio-picker hotkey-recorder port-number-input env-pair-input ip-cidr-input email-chip-input radius-picker spacing-scale-picker sort-direction-select date-preset-pills visibility-radio-cards step-rail vertical-tab-list command-shortcut-hint page-header-bar filter-tab-strip env-badge-switcher branch-selector workspace-pill quick-jump-menu pagination-compact doc-pager status-filter-pills breadcrumb-compact rail-icon-button anchor-pill-row mode-switch-tabs tenant-context-bar back-to-top-pill tree-branch-item tab-overflow-bar bento-metric-card feature-icon-card pricing-tier-card testimonial-quote-card author-byline-card changelog-entry-card integration-tile template-preview-card prompt-chip-card callout-banner empty-hint-box skeleton-list-row avatar-presence-ring verified-seal tier-crown-badge gradient-underline-text highlight-marker-text code-inline-pill kbd-combo ripple-surface beam-divider spotlight-header reveal-curtain tilt-badge glass-pill-container neon-divider scanline-frame terminal-prompt-line diff-line-preview json-key-badge cron-expression-badge hash-truncate-pill uuid-copy-pill ip-address-chip grid-dot-panel", "cron-schedule-builder", "regex-tester-card", "product-colorway-card", "hotkey-cheat-sheet", "currency-converter-widget", "api-key-generator", "jwt-token-decoder", "scroll-depth-tracker", "stepper-wizard-card", "color-contrast-checker", "rating-breakdown-card", "command-palette-preview", "git-branch-badge", "environment-diff-card", "countdown-timer-pill", "sql-query-pill", "token-usage-meter", "keyboard-shortcut-bar", "password-strength-meter", "otp-countdown-input", "latency-sparkline-card", "release-status-pill", "file-size-converter", "ip-subnet-calculator", "aspect-ratio-previewer", "markdown-toolbar-mini", "confetti-trigger-button", "timezone-overlap-strip", "color-palette-extractor", "pricing-seat-slider", "webhook-signature-badge", "storage-bucket-card", "semver-bump-picker", "gradient-angle-dial", "reading-time-badge", "dns-propagation-badge", "split-cta-button", "avatar-status-card", "cache-purge-pill", "json-path-explorer", "http-status-badge", "cron-next-runs", "jwt-expiry-countdown", "env-var-mask", "semver-range-checker", "pixel-grid-avatar", "keyboard-chord-detector", "metric-delta-chip", "file-tree-mini", "color-blindness-preview", "rate-limit-header-card", "slug-sanitizer-input", "css-shadow-generator", "base64-codec-pill", "viewport-breakpoint-pill", "billing-cycle-pill", "webhook-event-chip", "copy-command-bar", "date-range-presets", "status-uptime-bars", "priority-selector-pill", "font-scale-preview", "audio-waveform-mini", "card-flip-reveal", "tag-filter-strip", "hash-checksum-pill", "toast-position-picker", "regex-flag-toggles", "cpu-memory-gauge", "skeleton-layout-switcher", "border-radius-inspector", "locale-currency-pill", "markdown-badge-preview", "countdown-progress-ring", "shortcut-keycap-pair", "transfer-dual-list", "pin-code-input", "radial-gauge-meter", "sparkline-stat-tile", "spotlight-command-input", "segmented-pill-control", "floating-dock-rail", "confetti-milestone-card", "typing-effect-headline", "number-counter-ticker", "rating-emoji-feedback", "collapsible-alert-banner", "breadcrumb-overflow-trail", "chip-input-tags", "color-swatch-picker", "timeline-activity-feed", "drawer-slide-panel", "popover-filter-menu", "copy-snippet-inline", "progress-step-bar", "skeleton-card-grid", "toggle-group-toolbar", "avatar-group-stack", "image-zoom-loupe", "kbd-shortcut-hint", "accordion-faq-compact", "split-pane-resizer", "scroll-to-top-fab", "stat-comparison-card", "empty-state-action-card", "time-duration-stepper argon2-cost-slider url-query-builder address-zip-input api-endpoint-input cron-minute-slider currency-precision-input domain-name-input duration-seconds-stepper email-domain-filter env-key-name-input git-branch-input hex-color-input ip-address-input json-key-path-input max-retries-slider numeric-range-stepper port-binding-input rate-limit-rps-slider regex-pattern-input semver-tag-input timeout-ms-slider webhook-url-input alias-domain-input app-name-input aws-region-input bucket-name-input callback-uri-input cidr-block-input commit-sha-input cron-expr-input db-schema-input docker-image-input env-prefix-input graphql-endpoint-input issuer-id-input jwt-audience-input namespace-slug-input npm-scope-input org-handle-input package-name-input redirect-path-input repo-slug-input role-name-input s3-prefix-input slack-channel-input smtp-host-input ssh-host-input table-name-input team-name-input token-label-input user-handle-input webhook-secret-input", "tooltip-shortcut-badge command-modal-trigger confirm-action-popover detail-sheet-trigger hover-preview-badge quick-edit-popover share-link-popover shortcut-help-modal tooltip-info-chip action-sheet-trigger audit-detail-drawer column-picker-popover confirm-delete-modal date-popover-trigger env-import-modal export-options-menu filter-builder-popover help-shortcuts-drawer invite-member-modal json-raw-modal key-rotate-dialog notifications-popover profile-menu-popover quick-create-modal", "latency-region-pill dns-txt-preview graphql-depth-meter port-protocol-badge redis-ttl-badge sql-join-visualizer user-agent-parser-pill active-users-ticker bandwidth-usage-bar cache-hit-ratio-pill conversion-rate-chip cpu-thread-bars error-rate-sparkpill memory-heap-pill queue-backlog-counter replica-sync-pill request-throughput-tile storage-iops-meter uptime-days-badge active-connections-gauge api-latency-p50-bar api-latency-p99-bar build-duration-meter cache-memory-meter concurrent-builds-bar daily-events-meter db-connections-meter disk-iops-gauge egress-gb-meter eval-pass-meter gpu-vram-meter index-coverage-bar monthly-seats-meter network-rx-meter network-tx-meter queue-depth-meter rag-recall-meter retry-success-meter storage-quota-meter test-coverage-meter token-throughput-meter uptime-percent-meter webhook-rate-meter worker-cpu-meter", "docker-port-badge aes-key-generator base32-secret-badge cidr-overlap-checker cors-origin-pill csp-directive-builder ed25519-key-pill ip-v6-shortener json-bigint-badge ldap-dn-parser mime-type-lookup protobuf-field-pill regex-anchor-helper toml-key-preview xml-tag-formatter yaml-indent-checker font-weight-stepper letter-spacing-slider line-height-preview spacing-rem-converter text-truncate-preview code-diff-stat-pill curl-method-snippet env-badge-prefix eslint-rule-pill git-tag-badge graphql-op-pill json-size-badge npm-pkg-version-pill sql-index-badge ts-strict-badge ast-node-badge cli-flag-chip css-var-token docker-layer-chip env-example-line esm-export-pill git-rebase-pill http-cache-header json-path-chip k8s-label-chip makefile-target-pill mdx-frontmatter-chip npm-script-pill openapi-ref-chip postgres-type-chip prisma-relation-pill regex-group-chip rust-crate-badge sql-cte-chip zod-schema-pill", ])

const localReferenceDescriptions: Record<string, string> = {
  "ace-hover-border-gradient": "A React button with a pointer-following gradient border and keyboard focus styling.",
  "ace-text-hover-effect": "Outlined React typography that reveals a customizable gradient under the pointer.",
  "ace-sparkles": "An animated React text accent with a responsive, reduced-motion-aware particle canvas.",
}

const items: Entry[] = [
  {
    name: "Aurora",
    slug: "aurora",
    category: "Backgrounds",
    description: "Layered waves of light with adjustable color and motion.",
  },
  {
    name: "Studio Pass",
    slug: "studio-pass",
    category: "Cards",
    description: "A collectible pass that tilts and catches light as the pointer moves.",
  },
  ...primitives.map((x) => ({
    ...x,
    category: group(x.slug),
  })),
  ...references.map((x) => ({
    ...x,
    ...(localReferenceDescriptions[x.slug] ? { thumbnail: undefined, url: undefined, description: localReferenceDescriptions[x.slug] } : {}),
    category: group(x.slug),
  })),
  ...components.map((x) => ({
    ...x,
    category: originalBackgrounds.has(x.slug) ? "Backgrounds" : group(x.slug),
  })),
  ...blocks.map((x) => ({
    ...x,
    block: true,
    category: blockNames[x.category] ?? x.category[0].toUpperCase() + x.category.slice(1),
  })),
]
for (const item of items) {
  if (item.block && !blockCategories.includes(item.category)) blockCategories.push(item.category)
}
for (const x of additions) {
  const entry = { ...x, extension: true, hero: !!x.url, category: x.category ?? "" }
  if (entry.category) {
    const menu = x.block ? blockCategories : categories
    if (!menu.includes(entry.category)) menu.push(entry.category)
  }
  items.push(entry)
}
export const bySlug = new Map(items.map((x) => [x.slug, x]))

// The first example is the default. Keep distinct behavior accessible in the same view.
const groups: Record<string, Record<string, string>> = {
  "Elastic Reel": { "elastic-reel": "Gradient cards", "accordion-gallery": "Photo gallery" },
  Accordion: { accordion: "Compact", "shadcn-accordion": "Product FAQ" },
  Alert: { "shadcn-alert": "Inline", alert: "Animated" },
  Button: { "shadcn-button": "Basic", button: "Collection", "ace-tailwindcss-buttons": "More styles" },
  Card: {
    "shadcn-card": "Sign in",
    card: "Collection",
    login: "Login",
    "ace-signup-form": "Registration",
    "ace-cards-free": "More layouts",
  },
  "Data Table": { "data-table": "Interactive", "shadcn-data-table": "Payments" },
  Spinner: { "shadcn-spinner": "Payment", spinner: "Inline", "ace-loader": "Animated" },
  Carousel: {
    "shadcn-carousel": "Slides",
    "image-morph-carousel": "Image morph",
    "ace-carousel": "Gallery",
    "ace-apple-cards-carousel": "Expanding cards",
  },
  Sidebar: { "shadcn-sidebar": "Standard", "ace-sidebar": "Expandable" },
  Tabs: { "shadcn-tabs": "Standard", "ace-tabs": "Stacked" },
  "Code Block": { "shadcn-code-block": "Simple", "ace-code-block": "Highlighted" },
  "Command Menu": { "shadcn-command": "Palette", "command-search": "Animated" },
  Switch: { "animated-switch": "Animated", "shadcn-switch": "Basic" },
  Drawer: { "shadcn-drawer": "Standard", animateddrawer: "Animated" },
  Dialog: { "shadcn-dialog": "Standard", "ace-animated-modal": "Animated" },
  "Keyboard Shortcut": { "kbd-key": "Interactive", "shadcn-kbd": "Static" },
  "Avatar Stack": {
    "avatar-stack": "Stack",
    "shadcn-avatar": "Single & group",
    "ace-animated-tooltip": "Hover labels",
  },
  Badge: { "shadcn-badge": "Basic", "status-badge": "Status" },
  Chart: { animatedchart: "Animated area", "shadcn-chart": "Bar" },
  "Date Picker": { "shadcn-date-picker": "Date", "datetime-picker": "Date & time" },
  Checkbox: { "shadcn-checkbox": "Basic", "task-checkbox": "Task" },
  "Text Area": { "shadcn-textarea": "Basic", "autosize-textarea": "Auto resize" },
  Slider: { "shadcn-slider": "Standard", "dual-range-slider": "Dual range" },
  "Loading Button": { "loading-button": "Spinner", "ace-stateful-button": "Success state" },
  Skeleton: { "skeleton-reveal": "Reveal", "shadcn-skeleton": "Placeholder" },
  Toast: { "toast-stack": "Stack", "shadcn-toast": "Single" },
  Tooltip: { "shadcn-tooltip": "Text", "ace-tooltip-card": "Card" },
  "Navigation Menu": {
    "shadcn-navigation-menu": "Standard",
    "ace-navbar-menu": "Expandable",
    "ace-floating-navbar": "Floating",
    "ace-resizable-navbar": "Resizable",
  },
  Aurora: { aurora: "Interactive", "ace-aurora-background": "Soft light" },
  "3D Tilt Card": {
    "tilt-card": "Pointer tilt",
    "ace-3d-card-effect": "Layered",
    "ace-wobble-card": "Wobble",
  },
  Spotlight: { "ace-spotlight-new": "Multiple lights", "ace-spotlight": "Single light" },
  "Background Beams": { "ace-background-beams": "Beams", "ace-background-beams-with-collision": "Collision" },
  Globe: { "ace-3d-globe": "Rotating", "ace-github-globe": "Connections" },
  "Text Flip": {
    "ace-flip-words": "Words",
    "ace-container-text-flip": "Resizable",
    "ace-layout-text-flip": "Inline",
  },
  "Bento Grid": { "bento-grid": "Interactive", "ace-bento-grid": "Showcase" },
  "Tracing Beam": { "tracing-beam": "Interactive", "ace-tracing-beam": "Showcase" },
  "Card Stack": { "card-stack": "Interactive", "ace-card-stack": "Showcase" },
  "Macbook Scroll": { "macbook-scroll": "Interactive", "ace-macbook-scroll": "Showcase" },
  "Hero Parallax": { "hero-parallax": "Interactive", "ace-hero-parallax": "Showcase" },
  "ASCII Art": { "ascii-art": "Interactive", "ace-ascii-art": "Showcase" },
  "Magnetic Button": { "magnetic-button": "Interactive", "ace-magnetic-button": "Showcase" },
  "Evervault Card": { "evervault-card": "Interactive", "ace-evervault-card": "Showcase" },
  "Sticky Banner": { "sticky-banner": "Interactive", "ace-sticky-banner": "Showcase" },
  "Link Preview": { "link-preview": "Interactive", "ace-link-preview": "Showcase" },
}
const labels = new Map<string, string>()
const names: Record<string, string> = {
  "ace-hero-sections-free": "Hero Sections",
  "ace-feature-sections-free": "Feature Sections",
  "shadcn-input-otp": "OTP Input",
  "code-block": "Code Response",
  "ace-3d-pin": "3D Pin",
  "beam-search": "Beam Search",
  "ace-shooting-stars-and-stars-background": "Shooting Stars",
}
const lookup = new Map<string, Family>()
const routes = new Map<string, string>()
const aliases = new Map<string, string>()
export const hrefFor = (slug: string) => "#" + routes.get(slug)
export const resolveRoute = (key: string) => aliases.get(key) ?? key
const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "")
function addFamily(name: string, examples: Entry[]) {
  const family = { ...examples[0], name, examples }
  for (const [index, x] of examples.entries()) {
    const path =
      (family.block ? "block/" : "ui/") + slugify(name) + (index ? "/" + slugify(labels.get(x.slug)!) : "")
    if (aliases.has(path) || lookup.has(x.slug)) throw Error("Duplicate catalog entry " + path)
    routes.set(x.slug, path)
    aliases.set(path, x.slug)
    lookup.set(x.slug, family)
  }
}
for (const item of items) {
  if (item.block && !blockCategories.includes(item.category)) blockCategories.push(item.category)
}
for (const x of additions) {
  if (!x.family) continue
  if (!groups[x.family]) {
    const first = items.find((e) => e.name === x.family && !e.extension)!
    if (!first) throw Error("Unknown family " + x.family)
    groups[x.family] = { [first.slug]: "Standard" }
  }
  const first = bySlug.get(Object.keys(groups[x.family])[0])!
  bySlug.get(x.slug)!.category = first.category
  groups[x.family][x.slug] = x.name
}
for (const [name, examples] of Object.entries(groups)) {
  addFamily(
    name,
    Object.entries(examples).map(([key, label]) => {
      labels.set(key, label)
      return bySlug.get(key)!
    }),
  )
}
for (const x of items) if (!lookup.has(x.slug)) addFamily(names[x.slug] ?? x.name, [x])
export const familyFor = (slug: string) => lookup.get(slug)
export const variantName = (slug: string) => labels.get(slug)
const order = [
  "vx-color-picker",
  "vx-dashboard",
  "vx-agenda",
  "vx-product-list",
  "vx-chat",
  "vx-number-field",
  "vx-authentication",
  "metal-button",
  "avatar-stack",
  "aurora",
  "shadcn-command",
  "studio-pass",
  "animatedchart",
  "like-button",
  "beam-search",
  "animated-switch",
  "tilt-card",
  "data-table",
  "hold-to-confirm",
  "shadcn-calendar",
  "notification-bell",
  "shadcn-tabs",
  "shadcn-input-otp",
  "star-rating",
  "shadcn-slider",
  "loading-state",
  "area",
  "payments-table",
  "gradient-tiers",
  "project-empty",
  "prompt-composer",
]
const rank = (x: Entry) => (order.includes(x.slug) ? order.indexOf(x.slug) : x.thumbnail ? 2000 : 1000)
export const catalog = Array.from(new Set(lookup.values())).sort(
  (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, "en"),
)

export function initialProps(item: Entry, raw?: string) {
  const control = item.control
  if (!control) return {}
  if (typeof control.value === "string")
    return { initialColor: raw && /^#[a-f0-9]{6}$/i.test(raw) ? raw : control.value }
  const value = Number(raw)
  return {
    initialValue:
      raw && Number.isInteger(value) && value >= control.min! && value <= control.max!
        ? value
        : control.value,
  }
}
