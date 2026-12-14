import { Icon } from "./icons";

/** Data-processing consent toggle used by the candidate-pool forms. */
export function ConsentBox({ checked, error, onToggle, className = "" }: { checked: boolean; error?: boolean; onToggle: () => void; className?: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} className={`tp-consent ${checked ? "on" : ""} ${error ? "err" : ""} ${className}`} onClick={onToggle}>
      <span className="tp-box">
        <Icon name="checkBold" size={12} stroke="#fff" strokeWidth={3.5} />
      </span>
      <span>
        Tôi đồng ý để SHB thu thập, lưu trữ và sử dụng thông tin cá nhân trên cùng CV của tôi cho mục đích tuyển dụng, bao gồm liên hệ khi có vị trí phù hợp. Tôi có thể yêu cầu xem, sửa hoặc xoá dữ
        liệu bất cứ lúc nào theo <u>Chính sách bảo mật</u>.
      </span>
    </button>
  );
}
