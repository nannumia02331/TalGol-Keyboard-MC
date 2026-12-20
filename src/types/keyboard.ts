export type HomeTab =
  | 'home'
  | 'settings'
  | 'layout_studio'
  | 'talgol_themes'
  | 'theme_studio'
  | 'theme_generator'
  | 'size'
  | 'effect'
  | 'backup'
  | 'desk_buddy';

export type LayoutCategory =
  | 'custom'
  | 'numpad'
  | 'symbol'
  | 'phone'
  | 'calculator'
  | 'edit';

export type LayoutSubCategory =
  | 'main'
  | 'custom'
  | 'edit'
  | 'edit_2'
  | 'numpad'
  | 'numpad_bengali'
  | 'symbol_1'
  | 'symbol_2'
  | 'calculator'
  | 'macro'
  | 'layout_switcher';

export const LONG_PRESS_ACTIONS = [
  'None',
  'Tab',
  'Backspace',
  'Enter',
  'Spacebar',
  'Shift',
  'Symbol switch',
  'numpad toggle',
  'Undo',
  'Redo',
  'Cut',
  'Copy',
  'Copy all',
  'Paste',
  'Select all',
  'Forward delete',
  'Delete next word',
  'Delete prev word',
  'Delete line',
  'Delete paragraph',
  'delete all',
  'Toggle selection',
  'Clear',
  'Left',
  'Right',
  'Word left',
  'Word right',
  'Up',
  'Down',
  'Move HOME',
  'Move END',
  'Cursor move line start',
  'Cursor move line end',
  'Cursor move paragraph start',
  'Cursor move paragraph end',
  'Cursor move document start',
  'Cursor move document end',
  'Cursor move page up',
  'Cursor move page down',
  'Hide keyboard',
  'Open Clipboard',
  'Voice input',
  'Open emoji',
  'Open numpad',
  'Open numpad 2',
  'Open symbol 1',
  'Open symbol 2',
  'Open calculator',
  'Open phone',
  'Open text editing',
  'Open text editing 2',
  'Open macro',
  'TOGGLE_FLOATING',
  'TOGGLE_ONE_HANDED',
  'TOGGLE_RESIZE',
  'SWITCH_NEXT_LANG',
  'Lang globe',
  'Open layout picker',
  'Open layout switcher',
  'IME picker',
  'OPEN_SETTINGS',
  'Open text shortcuts',
] as const;

export type LongPressAction = (typeof LONG_PRESS_ACTIONS)[number];

export type KeyRole =
  | 'char'
  | 'shift'
  | 'backspace'
  | 'enter'
  | 'space'
  | 'symbol'
  | 'numpad'
  | 'lang'
  | 'action';

export interface ContextualConditionOutput {
  output?: string;
  replacePrevOutput?: string;
}

export interface ContextualTapTripletCond {
  single?: ContextualConditionOutput;
  double?: ContextualConditionOutput;
  triple?: ContextualConditionOutput;
}

export interface KeyAfterCharRule {
  chars: string;
  output: string;
  replacePrev?: boolean;
  replaceOutput?: string;
  doubleOutput?: string;
  doubleReplaceOutput?: string;
  tripleOutput?: string;
  tripleReplaceOutput?: string;
}

export interface KeyBeforeNextCharRule {
  nextChars: string;
  output: string;
  offset?: 0 | 1 | 2;
  matchMode?: 'replace_all' | 'replace_origin_only';
}

export interface KeyBehaviorConfig {
  afterPunctuation?: string;
  atSentenceStart?: string;
  wordStartSingle?: string;
  wordStartDouble?: string;
  wordStartTriple?: string;
  afterVowelOrKar?: string;
  afterVowel?: string;
  afterVowelDouble?: string;
  afterVowelTriple?: string;
  afterKarcinho?: string;
  afterKarcinhoSingle?: string;
  afterKarcinhoDouble?: string;
  afterKarcinhoTriple?: string;
  afterConsonant?: string;
  afterConsonantDouble?: string;
  afterConsonantTriple?: string;
  afterVowelCond?: ContextualTapTripletCond;
  afterConsonantCond?: ContextualTapTripletCond;
  afterSpace?: string;
  onSpaceAfter?: string;
  longPressKeepOutput?: string;
  longPressReplacePrevOutput?: string;
  afterCharRules?: KeyAfterCharRule[];
  beforeNextCharRules?: KeyBeforeNextCharRule[];
}

export type KeyIconFormat = 'svg' | 'png' | 'animated_svg' | 'lottie_json' | 'webp';
export type KeyDesignMode = 'css' | 'xml';

export interface KeyboardKey {
  id: string;
  label: string;
  shiftLabel?: string;
  role?: KeyRole;
  functionKeyId?: string;
  singlePress: string;
  doublePress: string;
  triplePress: string;
  shiftOutput: string;
  shiftDoublePress?: string;
  shiftTriplePress?: string;
  tapAction?: LongPressAction;
  longPressAction: LongPressAction;
  longPressOutput?: string;
  longPressReplacePrevOutput?: string;
  longPressRepeat?: boolean;
  longPressTargetLayoutId?: string;
  behavior?: KeyBehaviorConfig;
  shiftBehavior?: KeyBehaviorConfig;
  // Per-key geometry & visual overrides (optional; falls back to row/global defaults)
  width?: number; // flex weight or px width if widthUnit === 'px'; default weight 1 (e.g. 1 = standard, 1.5 = wide, 4 = spacebar)
  widthPx?: number; // explicit px width when customized in Size/Layout tab
  heightPx?: number; // explicit px height override
  marginLeft?: number;
  marginRight?: number;
  marginTop?: number;
  marginBottom?: number;
  fontSizePx?: number;
  fontWeight?: number;
  iconFormat?: KeyIconFormat;
  iconStyleId?: string;
  iconName?: string;
  iconData?: string;
  iconScale?: KeyImageScaleType;
  iconSizeScale?: number;
  iconOffsetX?: number;
  iconOffsetY?: number;
  iconAlpha?: number;
  keyImageUrl?: string;
  keyImageScale?: KeyImageScaleType;
  designMode?: KeyDesignMode;
  customCss?: string;
  customXml?: string;
}

export interface KeyboardRow {
  id: string;
  heightPx?: number; // per-row height override
  widthPercent?: number; // per-row width percentage (50 to 100)
  verticalGap?: number; // gap below/around row (ventricle/vertical gap)
  horizontalGap?: number; // gap between keys in this row
  keys: KeyboardKey[];
}

export interface LayoutCharClasses {
  consonants: string;
  vowels: string;
  karcinho: string;
}

export interface KeyboardLayout {
  id: string;
  name: string;
  category: LayoutCategory;
  subCategory?: LayoutSubCategory;
  languageTag?: 'bn' | 'en' | 'universal';
  inputMode?: 'normal' | 'phonetic';
  transliterationMode?: 'banglish';
  keyModifyingRules?: string;
  replacingModule?: import('../utils/layoutRules').LayoutReplacingModule;
  isBuiltIn?: boolean;
  fontFamily?: string;
  customFontId?: string;
  customFontName?: string;
  charClasses?: LayoutCharClasses;
  themeId?: string;
  rows: KeyboardRow[];
}

export interface KeyCombinationRule {
  id: string;
  layoutId: string;
  inputs: string[]; // 2, 3, 4+ sequential characters
  output: string;
  enabled: boolean;
}

export interface KeyRuleSettings {
  doublePressDelayMs: number;
  tripleTapTimeoutMs: number;
  longPressDelayMs: number;
  repeatKeyDelayMs?: number;
  doubleTapShiftCapsLock: boolean;
  repeatBackspaceHold: boolean;
}

export type BackgroundMediaType =
  | 'solid'
  | 'gradient'
  | 'image'
  | 'gif'
  | 'video'
  | 'lottie'
  | 'live_wallpaper'
  | 'animation';

export type LiveWallpaperPreset =
  | 'aurora_waves'
  | 'floating_bokeh'
  | 'matrix_rain'
  | 'starfield'
  | 'ripple_grid'
  | 'cosmic_nebula'
  | 'neon_rain'
  | 'sakura_drift';

export type BackgroundAnimationStyle =
  | 'aurora'
  | 'pulse'
  | 'shimmer'
  | 'nebula_spin'
  | 'cyber_wave'
  | 'prism_flow'
  | 'starlight_drift'
  | 'liquid_neon'
  | 'sunset_glow';

export type BackdropPatternType =
  | 'none'
  | 'snowflakes'
  | 'polka_pink'
  | 'starlight'
  | 'fireflies'
  | 'lucky_coins'
  | 'tropical_beach'
  | 'cyber_grid'
  | 'daisy_meadow'
  | 'plaid_red'
  | 'omnom_green'
  | 'scrapbook_pastel'
  | 'petal_hearts'
  | 'nature_crystal_dew';

export interface LayoutBackgroundConfig {
  type: BackgroundMediaType;
  solidColor: string;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
  mediaUrl?: string; // image / gif / video dataUrl or asset path
  lottieJson?: string; // raw Lottie JSON string for live vector animation backgrounds
  lottieName?: string;
  livePreset?: LiveWallpaperPreset;
  animationStyle?: BackgroundAnimationStyle;
  backdropPattern?: BackdropPatternType;
  overlayOpacity?: number;
}

export type SuggestionAnimationType = 'none' | 'shimmer' | 'slide' | 'pulse_glow' | 'wave';
export type SuggestionIconStyle = 'minimal' | 'duotone' | 'outline' | 'classic' | 'dewdrop_glass';

export interface SuggestionBarStyle {
  backgroundColor: string;
  textColor: string;
  animation: SuggestionAnimationType;
  iconStyle: SuggestionIconStyle;
  mediaType: 'none' | 'gif' | 'video';
  mediaUrl?: string;
  soundId?: string;
}

export type KeyImageScaleType =
  | 'full_cover'
  | 'fit_xy'
  | 'fit_center'
  | 'fit_start'
  | 'fit_end'
  | 'center'
  | 'center_crop'
  | 'center_inside';

export interface KeyVisualStyle {
  backgroundColor: string;
  textColor: string;
  cornerRadius: number;
  fontSize: number;
  shadowColor: string;
  shadowRadius: number;
  textShadowColor: string;
  textShadowRadius: number;
  glossy: boolean;
  keyImageUrl?: string;
  keyImageScale?: KeyImageScaleType;
  customCss: string;
  tapSoundId?: string;
  widthOverride?: number;
  heightOverride?: number;
  verticalGapOverride?: number;
  horizontalGapOverride?: number;
  marginLeftPx?: number;
  marginRightPx?: number;
  // Modern design properties
  useGradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  gradientAngle?: number;
  borderWidth?: number;
  borderColor?: string;
  backdropBlurPx?: number;
  keyDepth3dPx?: number;
  keyDepthColor?: string;
  opacity?: number;
  fontWeight?: number;
  letterSpacing?: number;
  fontFamily?: string;
  customFontId?: string;
  customFontName?: string;
}

export type ThemeVariantId =
  | 'capybara_cream'
  | 'neon_rgb_edge'
  | 'tropical_beach'
  | 'emerald_forest'
  | 'strawberry_bear'
  | 'lavender_sky'
  | 'pastel_stitch'
  | 'purple_lanterns'
  | 'lucky_crimson'
  | 'sunset_slate'
  | 'arctic_igloo'
  | 'pine_holiday'
  | 'holly_gloss'
  | 'velvet_berry'
  | 'gingerbread_stitch'
  | 'cyber_christmas'
  | 'daisy_meadow'
  | 'mint_cocoa'
  | 'plaid_cozy'
  | 'neon_xmas'
  | 'omnom_frog'
  | 'monster_pearl'
  | 'evergreen_neon'
  | 'lime_citrus'
  | 'demon_magenta'
  | 'deep_space'
  | 'kpop_scrapbook'
  | 'kpop_galaxy'
  | 'kpop_dream'
  | 'kpop_sunny'
  | 'rose_hearts'
  | 'nature_dewdrop_crystal';

export type KeyShapeType =
  | 'standard'
  | 'folder_tab'
  | 'pill_round'
  | 'rectangle'
  | 'keycap_3d'
  | 'soft_3d'
  | 'typewriter'
  | 'pixel_3d'
  | 'cyber_tab'
  | 'squircle_pro'
  | 'chamfer_gem'
  | 'floating_glass'
  | 'neon_frame'
  | 'leaf_petal'
  | 'hex_bevel'
  | 'macaron_cushion'
  | 'crystal_notch'
  | 'wave_arch'
  // New 2D key shapes
  | 'outline_2d'
  | 'dashed_2d'
  | 'dotted_2d'
  | 'stripe_2d'
  | 'double_border_2d'
  | 'corner_cut_2d'
  | 'diamond_2d'
  | 'trapezoid_2d'
  | 'parallelogram_2d'
  | 'angled_2d'
  | 'wavy_2d'
  | 'flower_2d'
  | 'cloud_2d'
  | 'heart_2d'
  | 'star_2d'
  | 'ticket_2d'
  | 'scalloped_2d'
  | 'badge_2d'
  | 'ribbon_2d'
  | 'stitch_2d'
  | 'shield_2d'
  | 'chevron_2d'
  | 'side_stripe_2d'
  | 'capsule_2d'
  // New 3D key shapes
  | 'glossy_3d'
  | 'bevel_3d'
  | 'crystal_3d'
  | 'layered_3d'
  | 'metallic_3d'
  | 'glass_3d'
  | 'neon_3d'
  | 'textured_3d'
  | 'cartoon_3d'
  | 'pillow_3d'
  | 'diamond_3d'
  | 'octagon_3d'
  | 'hex_3d'
  | 'cloud_3d'
  | 'flower_3d'
  | 'heart_3d'
  | 'star_3d'
  | 'shield_3d'
  | 'ticket_3d'
  | 'ribbon_3d'
  | 'crown_3d'
  | 'droplet_3d'
  // Additional 2D & 3D key shapes from styles sheet
  | 'circle_2d'
  | 'octagon_2d'
  | 'leaf_2d'
  | 'panel_2d'
  | 'arrow_2d'
  | 'rounded_diamond_2d'
  | 'petal_2d'
  | 'leaf_3d'
  | 'arrow_3d'
  | 'clover_3d'
  | 'panel_3d'
  | 'pentagon_2d'
  | 'parallelogram_left_2d'
  | 'ribbon_notch_2d'
  | 'chevron_left_2d'
  | 'swept_petal_2d';

export interface KeyboardTheme {
  id: string;
  name: string;
  source: 'ready' | 'custom' | 'playstore';
  category?: string;
  recommendedTopShape?: KeyboardTopShape;
  recommendedSuggestionThemeId?: SuggestionBarThemeId;
  recommendedIconStyle?: SuggestionIconStyle;
  externalPackageId?: string;
  themeVariant?: ThemeVariantId;
  disableVariantStickers?: boolean;
  isFavorite: boolean;
  keyShape?: KeyShapeType;
  defaultBackground: LayoutBackgroundConfig;
  perLayoutBackgrounds: Record<string, LayoutBackgroundConfig>; // keyed by layoutId or category
  keyStyle: KeyVisualStyle;
  perKeyStyles?: Record<string, Partial<KeyVisualStyle>>; // keyed by key.id for independent per-key theme design
  specialKeyBgColor: string;
  specialKeyTextColor: string;
  accentColor: string;
  suggestionBar: SuggestionBarStyle;
  applicableLayouts?: string[];
}

export interface SizeSettings {
  rowHeightPx: number;
  keyWidthScale: number; // percentage 60-140 or base key width
  fontSizePx: number;
  horizontalGapPx: number;
  verticalGapPx: number;
  suggestionBarHeightPx: number;
  paddingTopPx?: number;
  marginBottomPx: number;
  marginLeftPx: number;
  marginRightPx: number;
  borderKeyGapLeftPx?: number;
  borderKeyGapRightPx?: number;
  borderKeyGapTopPx?: number;
  borderKeyGapBottomPx?: number;
  topRowSuggestionGapPx?: number;
  doubleTripleTapWindowMs: number;
}

export type PressEffectType =
  | 'glass_press'
  | 'jelly_bounce'
  | 'rubber_pop'
  | 'chrome_flash'
  | 'rainbow_ripple'
  | 'neon_glow'
  | 'magic_sparkle'
  | 'liquid_splash'
  | 'cartoon_pop'
  | 'confetti_burst'
  | 'fire_touch'
  | 'ice_touch'
  | 'heart_pop'
  | 'bubble_pop_fx'
  | 'electric_shock'
  | 'wave_press'
  | 'pixel_burst'
  | 'star_explosion'
  | 'flower_bloom'
  | 'smoke_puff'
  | 'flip_3d_fx'
  | 'spring_bounce'
  | 'magnetic_pull'
  | 'laser_flash'
  | 'golden_shine'
  | 'crystal_shatter'
  | 'liquid_gel'
  | 'shockwave_ring'
  | 'rainbow_trail'
  | 'emoji_burst'
  | 'color_wave'
  | 'mech_glow'
  | 'circuit_pulse'
  | 'particle_burst'
  | 'key_blaze'
  | 'frost_crystal'
  | 'aurora_prism'
  | 'matrix_flash'
  | 'petal_bloom'
  | 'neon_orbit'
  | 'pixel_shatter'
  | 'starburst'
  | 'aqua_splash'
  | 'plasma_arc'
  | 'prism_tile'
  | 'ripple'
  | 'glow'
  | 'bounce'
  | 'ink'
  | 'spark'
  | 'laser_cross'
  | 'none';

export type KeyboardTopShape =
  | 'default'
  | 'rounded'
  | 'pill_gap'
  | 'crown_arch'
  | 'twin_pods'
  | 'bevel_hex'
  | 'floating_ribbon'
  | 'stepped_terrace'
  | 'concave_dip'
  | 'bracket_wing'
  | 'scallop_lace'
  | 'cathedral_arch'
  | 'chevron_crown'
  | 'notch_capsule'
  | 'wave_crest'
  | 'double_bezel'
  | 'dual_toolbar_bar'
  | 'single_dewdrop_bar';

export type ToolbarOutlineStyle =
  | 'aurora_silk'
  | 'liquid_fountain'
  | 'molten_lava'
  | 'desk_buddy_rim'
  | 'electric_lightning'
  | 'starlight_meteors'
  | 'cyber_pulse_rim'
  | 'royal_gold_rim'
  | 'stylish_animated'
  | 'water_flow'
  | 'flower_petals'
  | 'bird_flew'
  | 'fish_wavering'
  | 'fireworks_spark'
  | 'butterflies_flutter'
  | 'music_spectrum'
  | 'sakura_drift'
  | 'rainbow_prism_flow'
  | 'emerald_matrix_pulse'
  | 'cosmic_nebula_rim'
  | 'cherry_heart_parade'
  | 'golden_dragon_spark'
  | 'ice_aurora_frost';

export interface ToolbarOutlineConfig {
  enabled: boolean;
  style: ToolbarOutlineStyle;
  speed: number; // 0.5 to 2.5
  thicknessPx: number; // 1 to 14
  glowIntensity: number; // 0 to 100
  useCustomColors: boolean;
  primaryColor: string;
  secondaryColor: string;
  alpha?: number; // 0.05 to 1.0
}

export type PressAnimationType =
  | 'bounce'
  | 'spring_pop'
  | 'jelly'
  | 'press_sink'
  | 'flip_x'
  | 'pulse_zoom'
  | 'wobble'
  | 'tilt_snap'
  | 'float_lift'
  | 'ripple_press'
  | 'elastic_snap'
  | 'pop_rotate'
  | 'squash_stretch'
  | 'shiver_tap'
  | 'swing_pendulum'
  | 'drop_thud'
  | 'twist_snap'
  | 'none';

export type Effect3DType =
  | 'none'
  | 'tactile_keycap'
  | 'tilt_perspective'
  | 'floating_elevate'
  | 'isometric_block'
  | 'flip_card'
  | 'convex_cushion'
  | 'concave_dish'
  | 'neon_bevel_3d'
  | 'layered_deck_3d'
  | 'tilted_stadium_3d'
  | 'arcade_plunger_3d';

export type PopupEffectType =
  | 'bubble'
  | 'slide_up'
  | 'teardrop_3d'
  | 'glass_pill'
  | 'neon_card'
  | 'magnetic_bloom'
  | 'cyber_hud'
  | 'liquid_drop'
  | 'clay_3d'
  | 'aurora_glass'
  | 'retro_flip'
  | 'sparkle_crown'
  | 'comic_pop'
  | 'none';

export type PopupShapeStyle =
  | 'auto'
  | 'rectangle'
  | 'large_rectangle'
  | 'large_rounded'
  | 'normal'
  | 'pill_circle'
  | 'teardrop_3d'
  | 'glass_pill'
  | 'neon_card'
  | 'magnetic_bloom'
  | 'cyber_hud'
  | 'liquid_drop'
  | 'clay_3d'
  | 'aurora_glass'
  | 'retro_flip'
  | 'sparkle_crown'
  | 'comic_pop';

export type PopupAnimationType =
  | 'spring_pop'
  | 'elastic_bounce'
  | 'slide_glide'
  | 'flip_3d'
  | 'zoom_glow'
  | 'none';

export type PopupPositionType =
  | 'above'
  | 'high_float'
  | 'top_left'
  | 'top_right'
  | 'center';

export type SuggestionBarVisualStyle =
  | 'theme_default'
  | 'glassmorphism'
  | 'cyberpunk_neon'
  | 'claymorphism_3d'
  | 'minimalist_pastel'
  | 'gradient_style'
  | 'solid_color'
  | 'aurora_bar'
  | 'neon_glass'
  | 'neumorphic_soft'
  | 'holographic_bar'
  | 'sunset_pill';

export type PopupStickerStyle =
  | 'heart'
  | 'star'
  | 'flower'
  | 'bubble'
  | 'emoji'
  | 'coin'
  | 'butterfly'
  | 'cloud'
  | 'candy'
  | 'magic'
  | 'rocket'
  | 'firework'
  | 'duck'
  | 'mushroom'
  | 'lightning'
  | 'rainbow'
  | 'character'
  | 'confetti'
  | 'music'
  | 'diamond';

export type PopupMotionPreset =
  | 'scale_up'
  | 'bounce_up'
  | 'fly_away'
  | 'spin_pop'
  | 'fade_float';

export type SuggestionBarThemeId =
  | 'aurora_glow'
  | 'liquid_rainbow'
  | 'neon_pulse'
  | 'golden_sparkle'
  | 'bubble_float'
  | 'fire_glow'
  | 'galaxy_motion'
  | 'pastel_dream'
  | 'candy_pop'
  | 'sunset_vibe'
  | 'rainbow_glass'
  | 'electric_blue'
  | 'tropical_fresh'
  | 'royal_gold'
  | 'crystal_white'
  | 'midnight_blue'
  | 'emerald_luxury'
  | 'rose_gold'
  | '3d_arcade'
  | 'soft_neumorphism'
  | 'frosted_glass'
  | 'holographic_hud'
  | 'sakura_bloom'
  | 'ocean_wave'
  | 'dreamy_mesh'
  | 'obsidian_solid'
  | 'ivory_cloud'
  | 'emerald_solid'
  | 'amber_sunset_grad'
  | 'cobalt_cyan_grad'
  | 'live_aurora_ocean'
  | 'live_neon_matrix'
  | 'live_nebula_stars'
  | 'live_sunset_lava'
  | 'live_blossom_float'
  | 'live_prism_wave'
  | 'dewdrop_nature_glass'
  | (string & {});

export type SuggestionEntranceAnimation =
  | 'pop'
  | 'slide'
  | 'bounce'
  | 'zoom'
  | 'fade_glide'
  | 'flip_in'
  | 'type_reveal'
  | 'elastic_drop'
  | 'none';

export type SuggestionTapEffect =
  | 'squish_bounce'
  | 'ripple'
  | 'glow_pulse'
  | 'spark_pop'
  | 'scale_lift'
  | 'flash_border'
  | 'none';

export type DeskBuddyId =
  | 'none'
  | 'talgol_photo_boy'
  | 'talgol_3d_boy'
  | 'gamer_boy_rgb'
  | 'gamer_girl_rgb'
  | 'gamer_cat_rgb'
  | 'rgb_gamer_boy'
  | 'cute_girl_typer'
  | 'cute_cat_typer'
  | 'fluffy_chick'
  | 'white_kitten'
  | 'baby_penguin'
  | 'peeking_panda'
  | 'pastel_robot'
  | 'white_bunny'
  | 'ember_fox'
  | 'pastel_ghost'
  | 'mint_dino'
  | 'kawaii_strawberry'
  | 'red_panda'
  | 'caramel_bear'
  | 'blue_alien'
  | 'golden_duckling'
  | 'happy_frog'
  | 'chill_capybara'
  | 'mint_dragon'
  | 'dj_dino'
  | 'fluffy_owl'
  | 'honey_bee'
  | 'mini_astronaut'
  | 'happy_cloud'
  | 'wizard_slime'
  | 'gamer_girl'
  | 'gamer_boy'
  | 'coder_girl'
  | 'bongo_cat'
  | 'pixel_cat'
  | 'mini_robot'
  | 'baby_dragon'
  | 'scholar_owl'
  | 'cute_ghost'
  | 'boba_tea';

export type DeskBuddyAccessory =
  | 'none'
  | 'crown'
  | 'cap'
  | 'santa_hat'
  | 'wizard_hat'
  | 'beret'
  | 'bunny_ears'
  | 'halo';

export type DeskBuddyOutfit =
  | 'none'
  | 'hoodie'
  | 'sweater'
  | 'cape'
  | 'scarf'
  | 'bowtie'
  | 'vest'
  | 'kimono';

export type DeskBuddyExtraAccessory =
  | 'none'
  | 'reading_glasses'
  | 'cool_shades'
  | 'star_glasses'
  | 'headphones'
  | 'magic_wand'
  | 'mini_keyboard'
  | 'coffee_mug'
  | 'flower_clip';

export type DeskBuddyAnimationPreset =
  | 'auto_smart'
  | 'idle_float'
  | 'happy_dance'
  | 'wing_flap'
  | 'tail_wag'
  | 'zero_g'
  | 'magic_stars'
  | 'music_bob'
  | 'walk_patrol'
  | 'goofy_bounce'
  | 'calm_sit'
  | 'reading_glasses';

export type DeskBuddyGlassesStyle = 'reading_glasses' | 'cool_shades' | 'star_glasses';

export interface DeskBuddySlotConfig {
  id: DeskBuddyId;
  enabled?: boolean;
  outfit: DeskBuddyOutfit;
  outfitColor?: string;
  primaryColor: string;
  hatEnabled?: boolean;
  hat: DeskBuddyAccessory;
  hatColor?: string;
  glassesEnabled?: boolean;
  glassesStyle?: DeskBuddyGlassesStyle;
  glassesColor?: string;
  extraAccessory: DeskBuddyExtraAccessory;
  animationPreset: DeskBuddyAnimationPreset;
}
export type BuddyFunctionalReaction = 'none' | 'enter' | 'space' | 'backspace' | 'shift' | 'numpad' | 'edit' | 'symbol';
export type DeskBuddyPosition = 'left' | 'center' | 'right' | 'dynamic_random';
export type DeskBuddyPlacement = 'above' | 'beside';
export type DeskBuddyMood =
  | 'calm'
  | 'excited'
  | 'worried'
  | 'sleepy'
  | 'happy'
  | 'wake_up'
  | 'tired'
  | 'surprised'
  | 'laughing'
  | 'goodbye';

export type DeskBuddyAction =
  | 'idle'
  | 'magic'
  | 'scatter_flowers'
  | 'water_plants'
  | 'sing_song'
  | 'sing_mic'
  | 'play_guitar'
  | 'play_drums'
  | 'dance'
  | 'music_dance'
  | 'whistle'
  | 'dj_wave'
  | 'sleep_snore'
  | 'tired_lie'
  | 'laugh'
  | 'cry'
  | 'surprised'
  | 'angry'
  | 'shy'
  | 'yawn'
  | 'yawn_sneeze'
  | 'sneeze'
  | 'eye_roll'
  | 'facepalm'
  | 'think'
  | 'clap'
  | 'heart_hands'
  | 'butterflies'
  | 'rainbow'
  | 'confetti'
  | 'mouth_bubbles'
  | 'blow_bubbles'
  | 'rain_dance'
  | 'smell_flower'
  | 'snowfall'
  | 'shed_leaves'
  | 'offer_rose'
  | 'welcome_wave'
  | 'read_book'
  | 'camera_pose'
  | 'gift_box'
  | 'cook_pot';

export type SuggestionBarColorMode = 'auto' | 'light' | 'dark';
export type SuggestionBarBgMode = 'theme' | 'solid' | 'gradient';

export interface SuggestionBarConfig {
  visualStyle: SuggestionBarVisualStyle;
  themeId?: SuggestionBarThemeId | null;
  colorMode?: SuggestionBarColorMode;
  bgMode?: SuggestionBarBgMode;
  customBgColor?: string;
  customGradientFrom?: string;
  customGradientTo?: string;
  customGradientAngle?: number;
  customTextColor?: string;
  dynamicChipColors?: boolean;
  glassEnabled?: boolean;
  glassOpacity?: number;
  customBorderEnabled?: boolean;
  borderColor?: string;
  borderWidthPx?: number;
  borderRadiusPx?: number;
  bnFontFamily?: string;
  enFontFamily?: string;
  fontSizePx?: number;
  animationSpeed?: number;
  entranceAnimation: SuggestionEntranceAnimation;
  tapEffect: SuggestionTapEffect;
  ambientGlowOnPrimary: boolean;
  colorfulIcons: boolean;
  buddyEnabled?: boolean;
  buddy: DeskBuddyId;
  buddyAccessory: DeskBuddyAccessory;
  buddyOutfit?: DeskBuddyOutfit;
  buddyOutfitColor?: string;
  buddyColor?: string;
  buddyHatEnabled?: boolean;
  buddyHatColor?: string;
  buddyGlassesEnabled?: boolean;
  buddyGlassesStyle?: DeskBuddyGlassesStyle;
  buddyGlassesColor?: string;
  buddyExtraAccessory?: DeskBuddyExtraAccessory;
  buddyAnimationPreset?: DeskBuddyAnimationPreset;
  buddySlots?: DeskBuddySlotConfig[];
  buddyCount?: 1 | 2 | 3;
  buddyPosition: DeskBuddyPosition;
  buddyPlacement: DeskBuddyPlacement;
  buddyPositionChangeSec?: number;
  buddyAnimationSpeed?: number;
  buddyExtraActivitiesEnabled?: boolean;
  buddyActivityIntervalSec?: number;
  buddyRandomActivityDuration?: boolean;
  buddySelectedActivities?: DeskBuddyAction[];
  buddyMoodReactive: boolean;
  buddyTapReactions: boolean;
  buddySizeScale: number;
  buddyWidthPx?: number;
  buddyHeightPx?: number;
  buddyOffsetAboveOutlinePx?: number;
  buddyOutsideAlpha?: number; // 0 to 100
  buddyInteractionLevel?: number; // 10 to 100
  buddySoundEnabled?: boolean;
  buddySilentMode?: boolean;
  buddyBatterySaver?: boolean;
  buddyDynamicMotion?: boolean;
  buddyUnlockedIds?: Array<Exclude<DeskBuddyId, 'none'>>;
  buddyStoreCoins?: number;
  customThemes?: Array<{
    id: string;
    name: string;
    bnTitle: string;
    bnDesc: string;
    barBg: string;
    textColor: string;
    borderColor: string;
    chipBg: string;
    chipBorder: string;
    chipText: string;
    primaryChipBg: string;
    primaryChipText: string;
    accentColor: string;
    dynamicChips: string[];
    isAnimated?: boolean;
    animationClass?: string;
    particleKind?: string;
    category?: string;
  }>;
}

export type PandoraParticleEffect =
  | 'none'
  | 'falling_sakura'
  | 'floating_hearts'
  | 'firefly_orbs'
  | 'snowfall'
  | 'meteor_streaks'
  | 'bubble_rise'
  | 'aurora_ribbon'
  | 'music_visualizer'
  | 'butterfly_garden'
  | 'matrix_glyphs';

export interface PandoraAnimatedConfig {
  enabled: boolean;
  presetId: string;
  particleOverlay: PandoraParticleEffect;
  intensity: number; // 0 to 100
  speed: number; // 0.5 to 2.5
  reactiveBoost: boolean;
  keyShimmerWave: boolean;
  borderPulse: boolean;
  autoCycleEnabled: boolean;
  autoCycleSeconds: number;
}

export interface PerLayoutPressEffectConfig {
  pressEffectEnabled?: boolean;
  pressEffect?: PressEffectType;
  letterPressEffect?: PressEffectType;
  spacePressEffect?: PressEffectType;
  enterPressEffect?: PressEffectType;
  backspacePressEffect?: PressEffectType;
  effectSpeed?: number;
  effectSize?: number;
  effectGlowIntensity?: number;
  animationDurationMs?: number;
}

export interface EffectSettings {
  pressEffectEnabled?: boolean;
  pressEffect: PressEffectType;
  letterPressEffect?: PressEffectType;
  spacePressEffect?: PressEffectType;
  enterPressEffect?: PressEffectType;
  backspacePressEffect?: PressEffectType;
  effectSpeed?: number; // 0.4 to 2.5
  effectSize?: number; // 0.6 to 1.8
  effectGlowIntensity?: number; // 0 to 100
  effectParticleAmount?: number; // 1 to 16
  effectUseCustomColor?: boolean;
  effectCustomColor?: string;
  effectSoundEnabled?: boolean;
  keyboardTopShape?: KeyboardTopShape;
  topShapeGapPx?: number;
  topShapeSideInsetPx?: number;
  topShapeRadiusPx?: number;
  topShapeGlassTint?: boolean;
  topShapeAccentRim?: boolean;
  topShapeMatrixRadiusPx?: number;
  toolbarOutline?: ToolbarOutlineConfig;
  pressAnimation?: PressAnimationType;
  perLayoutPressAnimations?: Record<string, PressAnimationType>;
  perKeyPressAnimations?: Record<string, PressAnimationType>;
  perLayoutPerKeyPressAnimations?: Record<string, Record<string, PressAnimationType>>;
  perLayoutPressEffects?: Record<string, PerLayoutPressEffectConfig>;
  perKeyPressEffects?: Record<string, PressEffectType>;
  perLayoutPerKeyPressEffects?: Record<string, Record<string, PressEffectType>>;
  effect3d?: Effect3DType;
  depth3dPx?: number;
  perspective3dPx?: number;
  popupEffect: PopupEffectType;
  popupShapeStyle?: PopupShapeStyle;
  popupAnimation?: PopupAnimationType;
  popupPosition?: PopupPositionType;
  popupStickerStyle?: PopupStickerStyle;
  popupMotionPreset?: PopupMotionPreset;
  randomPopupEnabled?: boolean;
  popupColor: string;
  popupScale: number;
  popupOffsetY?: number;
  popupImageUrl?: string;
  popupImageScale?: KeyImageScaleType;
  swipeTrailEnabled: boolean;
  swipeTrailColor: string;
  swipeTrailStyle?: 'glow_line' | 'spark_dots' | 'ribbon';
  animationDurationMs: number;
  voiceWaveStyle: 'bars' | 'pulse' | 'ribbon';
  suggestionBarConfig?: SuggestionBarConfig;
  pandoraAnimated?: PandoraAnimatedConfig;
  spacebarMelody?: {
    enabled: boolean;
    style:
      | 'music_box'
      | 'kalimba'
      | 'crystal_harp'
      | 'warm_marimba'
      | 'soft_piano'
      | 'retro_chiptune';
    tempoMs: number;
    volume: number;
  };
  keyHopTrail?: {
    enabled: boolean;
    variant:
      | 'football'
      | 'cricket'
      | 'water'
      | 'fire'
      | 'fish'
      | 'bird'
      | 'firework'
      | 'star'
      | 'lightning'
      | 'butterfly';
    speed: 'ultra_fast' | 'fast' | 'smooth';
    size: number;
  };
  spacebarAquarium?: import('../utils/spacebarHopEffects').SpacebarAquariumConfig;
  keyboardSceneEffects?: import('../utils/keyboardSceneEffects').KeyboardSceneEffectsConfig;
}

export type BuiltInSoundProfile =
  | 'mechanical'
  | 'membrane'
  | 'typewriter'
  | 'water'
  | 'pop'
  | 'thock'
  | 'blue_switch'
  | 'bubble'
  | 'crystal'
  | 'wood'
  | 'marimba'
  | 'retro_8bit'
  | 'cyber_blip'
  | 'silent';

export interface CustomSoundAsset {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string; // persisted base64 audio data url (mp3/ogg/wav)
}

export interface SoundSettings {
  enabled: boolean;
  volume: number; // 0 to 100
  defaultProfile: BuiltInSoundProfile;
  perKeySoundIds: Record<string, string>; // keyId or keyLabel -> soundAssetId or builtInProfile
  suggestionSoundId: string;
  voiceSoundEnabled: boolean;
}

export interface DefaultLayoutAssignments {
  main: string;
  english?: string;
  custom?: string;
  numpad: string;
  numpadBengali?: string;
  numpad2?: string;
  symbol: string;
  symbol2?: string;
  themeSwitcher?: string;
  phone: string;
  calculator: string;
  edit: string;
  edit2?: string;
  macro?: string;
  layoutSwitcher?: string;
}

export type GestureDirection = 'up' | 'down' | 'left' | 'right';

export interface KeyGestureSlot {
  action: LongPressAction;
  customText?: string;
}

export interface KeyGestureBinding {
  id: string;
  layoutId: string;
  keyId: string;
  keyLabel: string;
  matchByLabel?: boolean;
  up?: KeyGestureSlot;
  down?: KeyGestureSlot;
  left?: KeyGestureSlot;
  right?: KeyGestureSlot;
}

export type SuggestionToolId =
  | 'voice_lang'
  | 'voice_mic'
  | 'voice_eraser'
  | 'task_menu'
  | 'ai_studio'
  | 'emoji'
  | 'clipboard'
  | 'numpad'
  | 'numpad2'
  | 'symbol'
  | 'symbol2'
  | 'phone'
  | 'themes'
  | 'calculator'
  | 'edit'
  | 'edit2'
  | 'layout_picker'
  | 'shortcuts'
  | 'resize'
  | 'home'
  | (string & {});

export interface CustomSuggestionToolItem {
  id: string;
  functionKeyId: string;
  label: string;
  iconId: string;
  role?: string;
  tapAction?: string;
  singlePress?: string;
}


export type EmojiFontPreset =
  | 'system'
  | 'noto_3d'
  | 'openmoji'
  | 'noto_color'
  | 'custom';

export interface CustomFontAsset {
  id: string;
  name: string;
  family: string;
  format: string;
  fileName: string;
  mimeType: string;
  dataUrl?: string;
}

export type KeyboardShowTransitionType =
  | 'slide_up'
  | 'fade'
  | 'scale_pop'
  | 'spring_rise'
  | 'flip_up'
  | 'glide_blur'
  | 'ppt_curtain'
  | 'ppt_morph'
  | 'ppt_origami'
  | 'ppt_cube'
  | 'ppt_blinds'
  | 'ppt_crush'
  | 'ppt_zoom_portal'
  | 'ppt_ripple'
  | 'ppt_peel'
  | 'none';

export type LayoutChangeTransitionType =
  | 'soft_fade'
  | 'smooth_slide'
  | 'gentle_zoom'
  | 'silk_flip'
  | 'cascade_wave'
  | 'ppt_curtain'
  | 'ppt_morph'
  | 'ppt_origami'
  | 'ppt_cube'
  | 'ppt_blinds'
  | 'ppt_crush'
  | 'ppt_zoom_portal'
  | 'ppt_ripple'
  | 'ppt_peel'
  | 'none';

export type TransitionSoundType =
  | 'none'
  | 'soft_whoosh'
  | 'crystal_chime'
  | 'bubble_pop'
  | 'silk_swipe'
  | 'zen_bell'
  | 'flutter'
  | 'digital_spark'
  | 'magic_sparkle'
  | 'paper_flip'
  | 'neon_zap'
  | 'water_ripple'
  | 'cosmic_glide'
  | 'wooden_knock'
  | 'custom';

export interface ChangeToRule {
  id: string;
  from: string;
  to: string;
  enabled: boolean;
  layoutId?: string;
}

export interface AppSettings {
  imeEnabledInAndroid: boolean;
  imeSelectedAsActive: boolean;
  skipIntro: boolean;
  hapticFeedback: boolean;
  hapticStrength: number;
  keyPopupPreview: boolean;
  keyHintsVisible?: boolean;
  autoCapitalize: boolean;
  showSuggestionBar: boolean;
  hideToolsWhileTyping: boolean;
  guessMissingLetters?: boolean;
  spacebarCursorSwipe?: boolean;
  spacebarSwipeEnabled?: boolean;
  spacebarSwipeAction?: 'cursor' | 'other' | 'change_language';
  spacebarSwipeLeftAction?: 'cursor' | 'change_language' | LongPressAction;
  spacebarSwipeRightAction?: 'cursor' | 'change_language' | LongPressAction;
  spacebarLongPressSwipeEnabled?: boolean;
  spacebarLongPressSwipeAction?: 'cursor' | 'other' | 'change_language';
  spacebarLongPressSwipeLeftAction?: 'cursor' | 'change_language' | LongPressAction;
  spacebarLongPressSwipeRightAction?: 'cursor' | 'change_language' | LongPressAction;
  deskBarCursorGestureEnabled?: boolean;
  keyboardGesturesEnabled?: boolean;
  keyboardGestures?: KeyGestureBinding[];
  suggestionToolOrder?: SuggestionToolId[];
  taskMenuOrder?: string[];
  hiddenSuggestionTools?: string[];
  customSuggestionTools?: CustomSuggestionToolItem[];
  emojiFontPreset?: EmojiFontPreset;
  customEmojiFontId?: string;
  keyboardShowTransition?: KeyboardShowTransitionType;
  layoutChangeTransition?: LayoutChangeTransitionType;
  transitionDurationMs?: number;
  transitionSound?: TransitionSoundType;
  customTransitionSoundId?: string;
  floatingMode: boolean;
  floatingX?: number;
  floatingY?: number;
  floatingWidthPx?: number;
  floatingHeightScale?: number;
  oneHandedMode: 'off' | 'left' | 'right';
  voiceLang: 'bn-BD' | 'en-US';
  showNumberRow?: boolean;
  numberRowHeightPx?: number;
  numberRowKeys?: KeyboardKey[];
  showTextEditingRow?: boolean;
  textEditingRowHeightPx?: number;
  textEditingRowKeys?: KeyboardKey[];
  defaultLayouts: DefaultLayoutAssignments;
  deletedLayoutIds?: string[];
  layoutThemeMap?: Record<string, string>;
  showLayoutIndicator?: boolean;
  layoutIndicatorColors?: Record<string, string>;
  aiVoiceHub?: import('../utils/aiVoiceHub').AiVoiceHubConfig;
}

export interface TextShortcut {
  id: string;
  trigger: string;
  expansion: string;
}

export interface TalGolState {
  settings: AppSettings;
  layouts: KeyboardLayout[];
  rules: KeyCombinationRule[];
  changeToRules?: ChangeToRule[];
  ruleSettings: KeyRuleSettings;
  themes: KeyboardTheme[];
  activeThemeId: string;
  size: SizeSettings;
  perLayoutSizes?: Record<string, Partial<SizeSettings>>;
  effect: EffectSettings;
  sound: SoundSettings;
  perLayoutSounds?: Record<string, Partial<SoundSettings>>;
  customSounds: CustomSoundAsset[];
  customFonts?: CustomFontAsset[];
  textShortcuts: TextShortcut[];
}
