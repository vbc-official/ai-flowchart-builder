# AI Flowchart Builder - Bilingual Templates & Examples

Reference templates for Mermaid flowcharts, swimlane subgraphs, and decision trees in English and Vietnamese.
Mẫu lưu đồ tham khảo song ngữ Anh - Việt cho quy trình kỹ thuật và vận hành doanh nghiệp.

---

## 1. English Template: Payment Webhook Processing with Retry & Fallback

**Use Case**: Backend API workflow handling payment webhooks with idempotency, retry limits, and dead-letter alerting.

```mermaid
flowchart TD
    START(["Webhook Received"]) --> VERIFY{"Valid Signature?"}
    VERIFY -->|No| REJ_401(["Return 401 & Log Alert"])
    VERIFY -->|Yes| IDEM{"Already Processed?"}
    IDEM -->|Yes| ACK_200(["Return 200 Idempotent"])
    IDEM -->|No| PARSE["Parse Payload & Update Order"]
    PARSE --> DB_OK{"DB Write Succeeded?"}
    DB_OK -->|Yes| NOTIFY["Emit Confirmation Email"]
    NOTIFY --> END_OK(["Return 200 OK"])
    DB_OK -->|No| RETRY{"Retry Count < 3?"}
    RETRY -->|Yes| WAIT["Backoff Wait & Requeue"]
    WAIT --> PARSE
    RETRY -->|No| DLQ["Move to Dead-Letter Queue"]
    DLQ --> ALERT(["Page On-Call & Return 500"])
```

### Decision & Exception Rules
| Decision Node | Condition | Next Step | Fallback / SLA |
| :--- | :--- | :--- | :--- |
| `VERIFY` | Signature invalid | `REJ_401` | Drop request, log IP |
| `IDEM` | Event ID exists | `ACK_200` | Skip duplicate write |
| `RETRY` | Retry >= 3 | `DLQ` -> `ALERT` | Alert on-call within 5m |

---

## 2. Vietnamese Template: Lưu Đồ Phê Duyệt Đề Xuất Mua Sắm (Swimlane)

**Tình huống**: Quy trình đề xuất và duyệt chi mua sắm thiết bị qua 3 bộ phận: Nhân viên đề xuất, Quản lý trực tiếp, và Tài chính - Kế toán.

```mermaid
flowchart TD
    subgraph NV["Nhân viên đề xuất"]
        S(["Bắt đầu: Tạo phiếu đề xuất"]) --> FILL[/"Nhập báo giá & lý do mua"/]
        FILL --> FIX["Chỉnh sửa & bổ sung báo giá"]
    end

    subgraph QL["Quản lý trực tiếp"]
        D_MGR{"Phê duyệt chuyên môn?"}
    end

    subgraph TC["Tài chính - Kế toán"]
        D_BUDGET{"Trong hạn mức ngân sách?"}
        CFO{"Duyệt vượt hạn mức?"}
        PO["Phát hành đơn đặt hàng PO"]
        END_OK(["Hoàn tất: Chờ nhận hàng"])
        END_NO(["Từ chối & Lưu hồ sơ"])
    end

    FILL --> D_MGR
    D_MGR -->|"Không đạt - Cần sửa"| FIX
    FIX --> D_MGR
    D_MGR -->|"Từ chối hẳn"| END_NO
    D_MGR -->|"Đồng ý"| D_BUDGET
    D_BUDGET -->|"Có"| PO
    D_BUDGET -->|"Không"| CFO
    CFO -->|"Đồng ý"| PO
    CFO -->|"Từ chối"| END_NO
    PO --> END_OK
```

### Quy tắc chuyển giao & SLA (Handoff & SLA)
- **Quản lý trực tiếp (`D_MGR`)**: Phản hồi trong vòng 24 giờ làm việc; nếu thiếu báo giá, trả về bước `FIX`.
- **Tài chính (`D_BUDGET` / `CFO`)**: Kiểm tra ngân sách trong 48 giờ; mọi khoản vượt hạn mức bắt buộc qua bước `CFO`.
