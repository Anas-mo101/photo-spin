import { cx } from "../utils";

function Spinner(props: { className?: string }) {
  return (
    <div className={cx("loadingSpinnerContainer", props.className)}>
      <div className="loadingSpinner"></div>
    </div>
  );
}

export default Spinner;
