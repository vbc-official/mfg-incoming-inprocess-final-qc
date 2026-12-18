#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="279"
SKILL_SLUG="mfg-incoming-inprocess-final-qc"
REPO_URL="https://github.com/vbc-official/mfg-incoming-inprocess-final-qc.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông số kỹ thuật và tiêu chuẩn sản phẩm" "Bản vẽ kỹ thuật, dung sai kích thước, yêu cầu ngoại quan, độ bền cơ lý, màu sắc và mẫu chuẩn (Golden Sample)."
  printf '  - %s: %s\n' "Kích thước lô hàng (Lot Size)" "Số lượng đơn vị trong mỗi lô nguyên vật liệu nhập về hoặc mỗi lô thành phẩm sản xuất."
  printf '  - %s: %s\n' "Mức kiểm tra và chỉ số AQL cam kết" "Mức kiểm tra (Level I, II, III) và ngưỡng AQL thỏa thuận với khách hàng (ví dụ: Critical 0, Major 1.0 hoặc 2.5, Minor 4.0)."
  printf '  - %s: %s\n' "Sơ đồ công đoạn sản xuất (Process Flow)" "Các điểm kiểm tra trọng yếu trên chuyền (Control Points) nơi dễ phát sinh lỗi hoặc trước công đoạn giá trị cao."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Quy trình kiểm soát chất lượng IQC - PQC - OQC kèm lưu đồ xử lý hàng không phù hợp (NCR)."
  printf '%s\n' "2. [ ] Bảng tiêu chuẩn kiểm tra (QC Inspection Standard / SIP) và Danh mục phân loại lỗi (Critical/Major/Minor) có hình ảnh minh họa."
  printf '%s\n' "3. [ ] Bảng tra cỡ mẫu AQL áp dụng riêng cho nhà máy theo các dải Lot Size phổ biến."
  printf '%s\n' "4. [ ] Biểu mẫu phiếu kiểm tra IQC, nhật ký tuần tra PQC và báo cáo xuất xưởng OQC."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Phân loại chỉ tiêu kiểm tra và thiết lập danh mục lỗi (Defect Classification)"
  printf '   - %s\n' "Lập bảng định nghĩa rõ thế nào là lỗi Critical (mất an toàn, vi phạm pháp luật), Major (mất chức năng, khách hàng từ chối) và Minor (lỗi thẩm mỹ nhỏ)."
  printf '   - %s\n' "Xác định phương pháp kiểm tra (đo bằng thước/dưỡng, kiểm ngoại quan dưới ánh sáng chuẩn, test chức năng) cho từng chỉ tiêu."
  printf '%s\n' "2. Thiết lập quy trình IQC (Kiểm tra nguyên vật liệu đầu vào)"
  printf '   - %s\n' "Quy định kiểm tra chứng chỉ chất lượng (COA/COC) của nhà cung cấp và lấy mẫu ngẫu nhiên theo bảng AQL dựa trên Lot Size nhập kho."
  printf '   - %s\n' "Thiết lập khu vực cách ly hàng chờ kiểm và quy trình dán nhãn trạng thái (Đạt - Xanh, Chờ xử lý - Vàng, Không đạt - Đỏ)."
  printf '%s\n' "3. Thiết lập quy trình PQC (Kiểm tra trên chuyền sản xuất)"
  printf '   - %s\n' "Bắt buộc kiểm tra sản phẩm đầu chuyền (First Article Inspection - FAI) mỗi đầu ca hoặc sau khi đổi mã hàng trước khi cho chạy hàng loạt."
  printf '   - %s\n' "Quy định tần suất tuần tra chuyền (ví dụ mỗi 1-2 giờ lấy 5 mẫu/chuyền) để phát hiện sớm xu hướng trôi sai số và dừng chuyền kịp thời."
  printf '%s\n' "4. Thiết lập quy trình OQC (Kiểm tra thành phẩm trước xuất xưởng)"
  printf '   - %s\n' "Lấy mẫu ngẫu nhiên đại diện từ tất cả các thùng hàng trong lô đã đóng gói hoàn chỉnh theo cỡ mẫu AQL quy định."
  printf '   - %s\n' "Kiểm tra đồng thời cả sản phẩm bên trong lẫn thông tin bao bì, mã vạch, tem nhãn và quy cách đóng thùng (Drop Test nếu cần)."
  printf '%s\n' "5. Xử lý lô hàng không đạt và thiết lập quy tắc chuyển đổi mức kiểm"
  printf '   - %s\n' "Khi số lỗi vượt ngưỡng từ chối (Re), thực hiện cách ly toàn lô, yêu cầu sàng lọc 100% (Sorting) hoặc trả về nhà cung cấp."
  printf '   - %s\n' "Áp dụng quy tắc chuyển đổi giữa kiểm tra Thường (Normal), Ngặt (Tightened) và Giảm nhẹ (Reduced) theo lịch sử chất lượng lô hàng."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Tra bảng ISO 2859-1: Từ Lot Size và Inspection Level (thường dùng Level II) -> tìm Mã chữ cái cỡ mẫu (Sample Size Code Letter) -> tra Cỡ mẫu (n) và cặp số Chấp nhận/Từ chối (Ac/Re) theo AQL."
  printf '  * %s\n' "Quy tắc AQL chuẩn: Nếu số mẫu lỗi <= Ac thì Chấp nhận lô (Accept); nếu >= Re thì Từ chối lô (Reject)."
  printf '  * %s\n' "Quy tắc chuyển kiểm Ngặt (Tightened): Khi có 2 trong 5 lô liên tiếp bị từ chối ở mức kiểm Thường, bắt buộc chuyển sang kiểm Ngặt cho đến khi 5 lô liên tiếp đạt."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
