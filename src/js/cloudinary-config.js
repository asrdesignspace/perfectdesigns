/**
 * ============================================================
 *  CLOUDINARY ASSET CONFIG
 * ------------------------------------------------------------
 *  Every image URL used on the site lives here, in ONE place.
 *  To swap an image, replace the URL on the right-hand side —
 *  nothing else in the codebase needs to change.
 *
 *  Replace "YOUR_CLOUD_NAME" everywhere with your actual
 *  Cloudinary cloud name once you have real assets uploaded.
 *
 *  Tip: append "f_auto,q_auto" to any Cloudinary URL for
 *  automatic format + quality optimization (already included
 *  below as a sensible default).
 * ============================================================
 */

const CLOUDINARY_BASE = "https://res.cloudinary.com/drtc6yecl/image/upload";

const CLOUDINARY_URLS = {
  // ---- Branding ----
  navbarLogo:      `${CLOUDINARY_BASE}/v1783786958/pd-logo_mipjoo.svg`,
  footerLogo:      `${CLOUDINARY_BASE}/v1783786958/pd-logo_mipjoo.svg`,

  // ---- Hero section ----
  heroImage:       `${CLOUDINARY_BASE}/v1783788180/hero_g50xj7.png`,

  // ---- Services Offered cards (each card rotates through its own array) ----
  service1Images: [
    `${CLOUDINARY_BASE}/v1783788245/img8_gnno6h.png`,
    `${CLOUDINARY_BASE}/v1783788244/img7_vwgoky.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788243/img6_uwkqrp.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788242/img5_uiiciq.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788241/img4_rjjsz4.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788240/img3_t9izxg.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788240/img2_ufanob.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788239/img1_ziyqd8.png'
  ],
  service2Images: [
    `${CLOUDINARY_BASE}/v1783788657/img4_es0myb.png`,
    `${CLOUDINARY_BASE}/v1783788656/img3_ch5cgp.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788655/img2_xm36wm.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788654/img1_tnih9v.png'
  ],
  service3Images: [
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788761/img9_gh6yd8.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788760/img8_b3m318.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788759/img7_i41b04.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788756/img6_twr12k.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788755/img5_wjiyan.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788732/img4_ycppm2.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788730/img3_rv6rmo.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788729/img2_z4wagr.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788727/img1_tcspe6.png'
  ],
  service4Images: [
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788213/img9_dplo31.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788212/img8_s6iw19.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788211/img7_l3uxvi.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788211/img6_beeilz.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788210/img5_vjoywu.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788209/img4_b515hq.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788209/img3_lgg0nz.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788208/img2_ngkwg4.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788207/img1_m1rnyf.png'
  ],
  service5Images: [
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788631/img8_pbzpry.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788630/img7_ptugs7.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788629/img6_zluswl.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788628/img5_moyetp.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788627/img4_ptovwy.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788626/img3_cevnve.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788625/img2_yrh23w.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783788624/img1_rxodef.png'
  ],

  // ---- Services Offered card icons (the small round badge on each card) ----
  service1Icon: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783868685/2d_izuac8.svg`,
  service2Icon: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783868687/landscape_nisyuq.svg`,
  service3Icon: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783868689/sira_vojac4.svg`,
  service4Icon: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783868686/authority_kvdidx.svg`,
  service5Icon: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783868685/3d_giz0wh.svg`,

  // ---- Our Story / Our Entities section ----
  storyBackground: `https://res.cloudinary.com/drtc6yecl/image/upload/v1783788025/about_ncx5rh.png`,
  storyBrandLogo:  `${CLOUDINARY_BASE}/v1783786958/old-logo_vvjuyw.svg`,
  entityMetalTone: `${CLOUDINARY_BASE}/v1783786958/metal_tone_interiors_mi6v4r.svg`,
  entityAsr:       `${CLOUDINARY_BASE}/v1783786958/asr-design-space_rdz5do.svg`,

  // ---- Projects Delivered slider ----
  projectImages: [
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783789733/img10_owzisp.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783789733/img11_lofuzx.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783789732/img18_j1ubqn.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783789732/img17_okxhr7.png`,
    `https://res.cloudinary.com/drtc6yecl/image/upload/v1783789732/img16_ksrven.png`,
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789732/img7_m1izej.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789731/img15_gg62wn.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789731/img14_pr0swl.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789731/img13_ulkdef.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789730/img12_ewcned.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789730/img9_sdgscm.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789729/img8_vvngp5.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789729/img4_yw9bxl.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789729/img6_kjbtlj.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789728/img2_num7xn.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789728/img5_nznbip.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789728/img3_blyrgr.png',
    'https://res.cloudinary.com/drtc6yecl/image/upload/v1783789728/img1_ozosn4.png'
  ],

  // ---- Why Choose Us section ----
  whyChooseImage: `${CLOUDINARY_BASE}/v1783834178/img7_z9jjbf.png`
};
