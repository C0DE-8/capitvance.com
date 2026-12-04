import { FiActivity, FiArrowUpRight } from "react-icons/fi";
import s from "./DemoActivityToast.module.css";

export default function DemoActivityToast() {
  return (
    <aside className={s.toast} aria-label="Platform feature">
      <div className={s.icon} aria-hidden="true">
        <FiActivity />
      </div>
      <div className={s.copy}>
        <span>YOUR WORKSPACE</span>
        <p><strong>Markets, balances, and account activity</strong></p>
        <small>One connected view, ready when you are.</small>
      </div>
      <FiArrowUpRight className={s.arrow} aria-hidden="true" />
    </aside>
  );
}
