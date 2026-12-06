// Generated from design/index.html by scripts/gen-skyline.mjs. Do not edit by hand.
/** Hero skyline. `.mine` gets `.lit` and `.glow` gets `.on` when the owner's window is lit. */
export function Skyline({ lit = false }: { lit?: boolean }) {
  return (
    <svg className="skyline" viewBox="0 0 1200 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs><radialGradient id="hbGlow"><stop offset="0" stopColor="#F2B705" stopOpacity=".55" /><stop offset="1" stopColor="#F2B705" stopOpacity="0" /></radialGradient></defs>
      <path d="M2.0 230.0 L2.0 112.0 L18.3 112.0 L18.3 100.0 L34.6 100.0 L34.6 88.0 L50.9 88.0 L50.9 70.0 L67.1 70.0 L67.1 88.0 L83.4 88.0 L83.4 100.0 L99.7 100.0 L99.7 112.0 L116.0 112.0 L116.0 230.0Z" fill="#0F3B3A" />
      <rect className="win" x="32.0" y="124" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="70.0" y="124" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="53.0" y="86" width="12" height="14" rx="6" opacity=".9" />
      <path d="M49.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M120.0 230V94C120.0 74 149.9 70 163.5 58Q188.0 46 212.5 58C226.1 70 256.0 74 256.0 94V230Z" fill="#1C5553" />
      <rect className="win" x="146.0" y="106" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="180.0" y="106" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="214.0" y="106" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="146.0" y="140" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="180.0" y="140" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="214.0" y="140" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="182.0" y="68" width="12" height="14" rx="6" opacity=".9" />
      <path d="M178.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M260.0 230V82Q283.6 82 293.6 60V48Q320.0 34 346.4 48V60Q356.4 82 380.0 82V230Z" fill="#174A48" />
      <rect className="win" x="292.0" y="94" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="332.0" y="94" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="292.0" y="128" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="332.0" y="128" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="314.0" y="56" width="12" height="14" rx="6" opacity=".9" />
      <path d="M310.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M384.0 230V106L457.0 60L530.0 106V230Z" fill="#22605D" />
      <rect className="win" x="412.5" y="118" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="449.0" y="118" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="485.5" y="118" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="412.5" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="449.0" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="485.5" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="451.0" y="80" width="12" height="14" rx="6" opacity=".9" />
      <path d="M447.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M534.0 230.0 L534.0 72.0 L552.3 72.0 L552.3 60.0 L570.6 60.0 L570.6 48.0 L588.9 48.0 L588.9 30.0 L607.1 30.0 L607.1 48.0 L625.4 48.0 L625.4 60.0 L643.7 60.0 L643.7 72.0 L662.0 72.0 L662.0 230.0Z" fill="#0F3B3A" />
      <rect className="win" x="558.0" y="84" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="590.0" y="84" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="622.0" y="84" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="558.0" y="118" width="16" height="22" rx="2" opacity=".9" />
      <circle className={`glow${lit ? " on" : ""}`} cx="598.0" cy="129.0" r="38" fill="url(#hbGlow)" />
      <rect className={`win mine${lit ? " lit" : ""}`} x="590.0" y="118" width="16" height="22" rx="2" />
      <rect className="win" x="622.0" y="118" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="558.0" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="590.0" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="622.0" y="152" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="592.0" y="46" width="12" height="14" rx="6" opacity=".9" />
      <path d="M588.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M666.0 230V100C666.0 80 691.5 76 703.1 64Q724.0 52 744.9 64C756.5 76 782.0 80 782.0 100V230Z" fill="#1C5553" />
      <rect className="win" x="696.7" y="112" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="735.3" y="112" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="696.7" y="146" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="735.3" y="146" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="718.0" y="74" width="12" height="14" rx="6" opacity=".9" />
      <path d="M714.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M786.0 230.0 L786.0 88.0 L806.3 88.0 L806.3 76.0 L826.6 76.0 L826.6 64.0 L846.9 64.0 L846.9 46.0 L867.1 46.0 L867.1 64.0 L887.4 64.0 L887.4 76.0 L907.7 76.0 L907.7 88.0 L928.0 88.0 L928.0 230.0Z" fill="#174A48" />
      <rect className="win" x="813.5" y="100" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="849.0" y="100" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="884.5" y="100" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="813.5" y="134" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="849.0" y="134" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="884.5" y="134" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="851.0" y="62" width="12" height="14" rx="6" opacity=".9" />
      <path d="M847.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M932.0 230V114Q956.7 114 966.7 92V80Q994.0 66 1021.3 80V92Q1031.3 114 1056.0 114V230Z" fill="#13211F" />
      <rect className="win" x="965.3" y="126" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1006.7" y="126" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="988.0" y="88" width="12" height="14" rx="6" opacity=".9" />
      <path d="M984.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <path d="M1060.0 230V98L1129.0 52L1198.0 98V230Z" fill="#22605D" />
      <rect className="win" x="1086.5" y="110" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1121.0" y="110" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1155.5" y="110" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1086.5" y="144" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1121.0" y="144" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1155.5" y="144" width="16" height="22" rx="2" opacity=".9" />
      <rect className="win" x="1123.0" y="72" width="12" height="14" rx="6" opacity=".9" />
      <path d="M1119.0 230V200a10 10 0 0 1 20 0V230Z" fill="#EEF1EC" opacity=".25" />
      <rect x="0" y="228" width="1200" height="2" fill="#13211F" />
    </svg>
  );
}
