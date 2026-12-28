/** Hero drawing: a camera, a model eye and two books, one for each project.
 *  Flat planes only, lit from the upper left. Hero.css continues the wall and
 *  table to the left, so keep their colours in step. viewBox 1440 x 900. */
export function StillLife() {
  return (
    <svg viewBox="0 0 1440 900" aria-hidden="true">
      <defs>
        <clipPath id="sl-eye"><circle cx="545" cy="215" r="135" /></clipPath>
        <clipPath id="sl-lens"><circle cx="256" cy="436" r="92" /></clipPath>
        <clipPath id="sl-glass"><circle cx="256" cy="436" r="54" /></clipPath>
      </defs>
      <path fill="#d5dbe0" d="M0 0h1440v700H0z" />
      <path fill="#e4e8eb" d="M1010 0h270L930 700H560zM1330 0h110v90L1100 700H990z" />
      <path fill="#8d9aa5" d="M0 700h1440v200H0z" /><path fill="#76838f" d="M0 700h1440v7H0z" />
      <g transform="translate(424 60) scale(1.36)">
        <path fill="#b7c1c9" d="M592 105a135 135 0 0 1 135 135 135 135 0 0 1-115 133v98h-34V374A135 135 0 0 1 592 105z" />
        <path fill="#6b7985" d="M455 548h285v18H500zM100 548h470l50 26H150z" />
        <g clipPath="url(#sl-eye)">
          <path fill="#7d8c99" d="M400 70h300v300H400z" /><circle cx="520" cy="190" r="132" fill="#a3b0ba" /><circle cx="498" cy="168" r="98" fill="#c3ccd3" />
          <g fill="none" stroke="#3b4852" strokeWidth="3.5" strokeLinecap="round">
            <path d="M600 205c-40-60-90-80-150-72M600 205c-50 50-90 80-150 76M600 205c-20-50-20-80-50-122M600 205c-20 60-40 90-70 132M600 205c30-20 50-24 84-20M600 205c26 24 44 40 72 48" />
            <path strokeWidth="2" d="M530 142c-20 20-50 30-90 40M520 268c-30-10-50-10-90-24" />
          </g>
          <circle cx="600" cy="205" r="24" fill="#f7f8f9" />
        </g>
        <path fill="#5d6b77" d="M535 349h20v78h-20z" /><path fill="#323c44" d="M546 349h9v78h-9zM480 426h130v14H480z" />
        <path fill="#6f7f8d" d="M425 440h280v60H425z" /><path fill="#f1f3f4" d="M437 450h268v40H437z" /><path fill="#53616c" d="M437 440h173v10H437z" />
        <path fill="#2a343c" d="M455 500h270v48H455z" /><path fill="#dde2e6" d="M465 508h260v32H465z" /><path fill="#a9b5be" d="M465 508h240v8H465z" />
        <path stroke="#b3bdc5" d="M437 463h268M437 476h268M465 524h260M465 532h260" />
        <path fill="#5d6b77" d="M100 330h78l24-42h110l24 42h74v220H100z" /><path fill="#3b464f" d="M312 288l24 42h74v220h-60V330l-38-42zM100 492h310v58H100z" />
        <path fill="#1f262b" d="M100 372h310v120H100z" /><path fill="#14191d" d="M350 372h60v120h-60z" /><path fill="#9aa7b2" d="M122 312h42v18h-42z" />
        <path fill="#14191d" d="M222 300h70v22h-70z" /><path fill="#7d8c99" d="M226 304h30l-10 14h-20z" />
        <circle cx="266" cy="448" r="92" fill="#0c0f11" />
        <g clipPath="url(#sl-lens)"><path fill="#7d8c99" d="M160 340h200v200H160z" /><path fill="#dde2e6" d="M160 340h190L160 530z" /></g>
        <circle cx="256" cy="436" r="79" fill="#171c20" /><circle cx="256" cy="436" r="66" fill="none" stroke="#46535e" strokeWidth="3" />
        <g clipPath="url(#sl-glass)"><path fill="#2f3b45" d="M200 380h112v112H200z" /><circle cx="240" cy="420" r="46" fill="#526270" /></g>
        <circle cx="256" cy="436" r="25" fill="#0c0f11" /><path d="M216 414a48 48 0 0 1 34-25" stroke="#f3f5f6" strokeWidth="7" fill="none" />
      </g>
    </svg>
  );
}
