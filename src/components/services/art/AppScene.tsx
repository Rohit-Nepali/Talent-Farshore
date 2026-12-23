import { Scene } from "./Scene";
import { SceneLine } from "./SceneLine";

/** Web and mobile app wireframes. */
export function AppScene() {
  return (
    <Scene index={0}>
      <rect x="30" y="14" width="210" height="112" rx="4" fill="none" stroke="#00bfe3" strokeWidth="2" />
      <SceneLine d="M30 34H240" color="#00bfe3" />
      <path d="M44 48h55v62H44z" fill="#4736a3" />
      <path d="M110 48h115v22H110z" fill="#8bdcd3" />
      <SceneLine d="M112 86H220M112 100H200M112 114H170" color="#92c841" />
      <rect x="238" y="36" width="56" height="100" rx="4" fill="#0c192b" stroke="#00bfe3" strokeWidth="2" />
      <SceneLine d="M248 54H284M248 68H284V108H248ZM258 124H274" color="#8bdcd3" />
    </Scene>
  );
}
