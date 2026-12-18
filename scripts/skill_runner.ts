import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "279",
  "slug": "mfg-incoming-inprocess-final-qc",
  "title": "Thiết lập quy trình kiểm tra chất lượng IQC, PQC và OQC theo chuẩn AQL",
  "description": "Xây dựng hệ thống kiểm soát chất lượng 3 lớp từ đầu vào (IQC), trên chuyền (PQC) đến thành phẩm xuất xưởng (OQC) dựa trên tiêu chuẩn lấy mẫu thống kê AQL (ISO 2859-1) và bảng tiêu chí lỗi.",
  "category": "Sản xuất, Chất lượng, ISO & An toàn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông số kỹ thuật và tiêu chuẩn sản phẩm",
      "detail": "Bản vẽ kỹ thuật, dung sai kích thước, yêu cầu ngoại quan, độ bền cơ lý, màu sắc và mẫu chuẩn (Golden Sample)."
    },
    {
      "field": "Kích thước lô hàng (Lot Size)",
      "detail": "Số lượng đơn vị trong mỗi lô nguyên vật liệu nhập về hoặc mỗi lô thành phẩm sản xuất."
    },
    {
      "field": "Mức kiểm tra và chỉ số AQL cam kết",
      "detail": "Mức kiểm tra (Level I, II, III) và ngưỡng AQL thỏa thuận với khách hàng (ví dụ: Critical 0, Major 1.0 hoặc 2.5, Minor 4.0)."
    },
    {
      "field": "Sơ đồ công đoạn sản xuất (Process Flow)",
      "detail": "Các điểm kiểm tra trọng yếu trên chuyền (Control Points) nơi dễ phát sinh lỗi hoặc trước công đoạn giá trị cao."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại chỉ tiêu kiểm tra và thiết lập danh mục lỗi (Defect Classification)",
      "actions": [
        "Lập bảng định nghĩa rõ thế nào là lỗi Critical (mất an toàn, vi phạm pháp luật), Major (mất chức năng, khách hàng từ chối) và Minor (lỗi thẩm mỹ nhỏ).",
        "Xác định phương pháp kiểm tra (đo bằng thước/dưỡng, kiểm ngoại quan dưới ánh sáng chuẩn, test chức năng) cho từng chỉ tiêu."
      ]
    },
    {
      "stepTitle": "Thiết lập quy trình IQC (Kiểm tra nguyên vật liệu đầu vào)",
      "actions": [
        "Quy định kiểm tra chứng chỉ chất lượng (COA/COC) của nhà cung cấp và lấy mẫu ngẫu nhiên theo bảng AQL dựa trên Lot Size nhập kho.",
        "Thiết lập khu vực cách ly hàng chờ kiểm và quy trình dán nhãn trạng thái (Đạt - Xanh, Chờ xử lý - Vàng, Không đạt - Đỏ)."
      ]
    },
    {
      "stepTitle": "Thiết lập quy trình PQC (Kiểm tra trên chuyền sản xuất)",
      "actions": [
        "Bắt buộc kiểm tra sản phẩm đầu chuyền (First Article Inspection - FAI) mỗi đầu ca hoặc sau khi đổi mã hàng trước khi cho chạy hàng loạt.",
        "Quy định tần suất tuần tra chuyền (ví dụ mỗi 1-2 giờ lấy 5 mẫu/chuyền) để phát hiện sớm xu hướng trôi sai số và dừng chuyền kịp thời."
      ]
    },
    {
      "stepTitle": "Thiết lập quy trình OQC (Kiểm tra thành phẩm trước xuất xưởng)",
      "actions": [
        "Lấy mẫu ngẫu nhiên đại diện từ tất cả các thùng hàng trong lô đã đóng gói hoàn chỉnh theo cỡ mẫu AQL quy định.",
        "Kiểm tra đồng thời cả sản phẩm bên trong lẫn thông tin bao bì, mã vạch, tem nhãn và quy cách đóng thùng (Drop Test nếu cần)."
      ]
    },
    {
      "stepTitle": "Xử lý lô hàng không đạt và thiết lập quy tắc chuyển đổi mức kiểm",
      "actions": [
        "Khi số lỗi vượt ngưỡng từ chối (Re), thực hiện cách ly toàn lô, yêu cầu sàng lọc 100% (Sorting) hoặc trả về nhà cung cấp.",
        "Áp dụng quy tắc chuyển đổi giữa kiểm tra Thường (Normal), Ngặt (Tightened) và Giảm nhẹ (Reduced) theo lịch sử chất lượng lô hàng."
      ]
    }
  ],
  "rules": [
    "Tra bảng ISO 2859-1: Từ Lot Size và Inspection Level (thường dùng Level II) -> tìm Mã chữ cái cỡ mẫu (Sample Size Code Letter) -> tra Cỡ mẫu (n) và cặp số Chấp nhận/Từ chối (Ac/Re) theo AQL.",
    "Quy tắc AQL chuẩn: Nếu số mẫu lỗi <= Ac thì Chấp nhận lô (Accept); nếu >= Re thì Từ chối lô (Reject).",
    "Quy tắc chuyển kiểm Ngặt (Tightened): Khi có 2 trong 5 lô liên tiếp bị từ chối ở mức kiểm Thường, bắt buộc chuyển sang kiểm Ngặt cho đến khi 5 lô liên tiếp đạt."
  ],
  "pitfalls": [
    "Lấy mẫu tiện tay ở ngay đầu thùng trên cùng thay vì lấy mẫu ngẫu nhiên phân tầng từ nhiều thùng khác nhau trong lô.",
    "Không có mẫu giới hạn (Limit Sample) trực quan dẫn đến nhân viên QC và quản đốc tranh cãi cảm tính về lỗi ngoại quan.",
    "Bỏ qua bước kiểm sản phẩm đầu tiên (FAI) đầu ca, dẫn đến cả chuyền chạy sai kích thước hàng giờ mới phát hiện."
  ],
  "checklist": [
    "Quy trình kiểm soát chất lượng IQC - PQC - OQC kèm lưu đồ xử lý hàng không phù hợp (NCR).",
    "Bảng tiêu chuẩn kiểm tra (QC Inspection Standard / SIP) và Danh mục phân loại lỗi (Critical/Major/Minor) có hình ảnh minh họa.",
    "Bảng tra cỡ mẫu AQL áp dụng riêng cho nhà máy theo các dải Lot Size phổ biến.",
    "Biểu mẫu phiếu kiểm tra IQC, nhật ký tuần tra PQC và báo cáo xuất xưởng OQC."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
