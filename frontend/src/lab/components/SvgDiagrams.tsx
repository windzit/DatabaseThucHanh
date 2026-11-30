export function ArchitectureFlowDiagram() {
  return (
    <svg
      viewBox="0 0 860 220"
      className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3"
      role="img"
      aria-label="Sơ đồ luồng Client - Application - Query - Database"
    >
      <defs>
        <marker
          id="arrowBlue"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#38BDF8" />
        </marker>
        <marker
          id="arrowEmerald"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#34D399" />
        </marker>
      </defs>

      {/* Node 1: Client */}
      <rect x="20" y="55" width="165" height="92" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="102" y="86" textAnchor="middle" fill="#67E8F9" fontSize="11" fontWeight="700">1. CLIENT UI</text>
      <text x="102" y="106" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">Trình duyệt / Form</text>
      <text x="102" y="126" textAnchor="middle" fill="#94A3B8" fontSize="10">Gửi dữ liệu đầu vào</text>

      {/* Arrow 1 -> 2 */}
      <line x1="185" y1="101" x2="228" y2="101" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrowBlue)" />

      {/* Node 2: App Layer */}
      <rect x="234" y="55" width="180" height="92" rx="12" fill="#0F172A" stroke="#6366F1" strokeWidth="1.5" />
      <text x="324" y="86" textAnchor="middle" fill="#A5B4FC" fontSize="11" fontWeight="700">2. APP &amp; VALIDATION</text>
      <text x="324" y="106" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">API + Zod Schema</text>
      <text x="324" y="126" textAnchor="middle" fill="#94A3B8" fontSize="10">Kiểm tra kiểu &amp; định dạng</text>

      {/* Arrow 2 -> 3 */}
      <line x1="414" y1="101" x2="457" y2="101" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrowBlue)" />

      {/* Node 3: Query Builder */}
      <rect x="463" y="42" width="190" height="118" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
      <text x="558" y="70" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">3. QUERY LAYER</text>
      <text x="558" y="91" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">Prepared Statement (?)</text>
      <rect x="480" y="104" width="156" height="40" rx="6" fill="#064E3B" fillOpacity="0.45" stroke="#10B981" strokeOpacity="0.4" />
      <text x="558" y="121" textAnchor="middle" fill="#A7F3D0" fontSize="10">Tách rời Mã lệnh SQL</text>
      <text x="558" y="135" textAnchor="middle" fill="#A7F3D0" fontSize="10">và Tham số Dữ liệu</text>

      {/* Arrow 3 -> 4 */}
      <line x1="653" y1="101" x2="696" y2="101" stroke="#34D399" strokeWidth="2" markerEnd="url(#arrowEmerald)" />

      {/* Node 4: Database */}
      <rect x="702" y="55" width="140" height="92" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
      <text x="772" y="86" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">4. DATABASE</text>
      <text x="772" y="106" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">SQL Engine</text>
      <text x="772" y="126" textAnchor="middle" fill="#94A3B8" fontSize="10">Thực thi AST an toàn</text>

      <text x="430" y="196" textAnchor="middle" fill="#94A3B8" fontSize="11">
        Nguyên tắc cốt lõi: Dữ liệu từ người dùng không bao giờ được phép thay đổi cấu trúc cây cú pháp SQL (AST).
      </text>
    </svg>
  );
}

export function SandboxErdDiagram() {
  return (
    <svg
      viewBox="0 0 840 280"
      className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3"
      role="img"
      aria-label="Sơ đồ ERD dữ liệu Sandbox của Cybersecurity Lab"
    >
      <defs>
        <marker
          id="erdArrow"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#38BDF8" />
        </marker>
      </defs>

      {/* Table 1: mock_accounts */}
      <rect x="24" y="26" width="236" height="225" rx="10" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
      <rect x="24" y="26" width="236" height="34" rx="10" fill="#1E3A8A" />
      <text x="142" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">mock_accounts</text>
      <text x="38" y="82" fill="#93C5FD" fontSize="11" fontFamily="monospace">PK id : INTEGER</text>
      <text x="38" y="104" fill="#FDE68A" fontSize="11" fontFamily="monospace">UK accountCode : TEXT</text>
      <text x="38" y="126" fill="#E2E8F0" fontSize="11" fontFamily="monospace">holderName : TEXT</text>
      <text x="38" y="148" fill="#E2E8F0" fontSize="11" fontFamily="monospace">username : TEXT</text>
      <text x="38" y="170" fill="#E2E8F0" fontSize="11" fontFamily="monospace">role : CUSTOMER | VIP</text>
      <text x="38" y="192" fill="#E2E8F0" fontSize="11" fontFamily="monospace">balance : INTEGER</text>
      <text x="38" y="214" fill="#E2E8F0" fontSize="11" fontFamily="monospace">status : ACTIVE | LOCKED</text>
      <text x="38" y="236" fill="#94A3B8" fontSize="11" fontFamily="monospace">pinHint : TEXT</text>

      {/* Relation 1 -> 2 */}
      <line x1="260" y1="102" x2="306" y2="102" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#erdArrow)" />
      <text x="283" y="92" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">1 : N</text>

      {/* Table 2: mock_transactions */}
      <rect x="312" y="26" width="246" height="225" rx="10" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
      <rect x="312" y="26" width="246" height="34" rx="10" fill="#065F46" />
      <text x="435" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">mock_transactions</text>
      <text x="326" y="82" fill="#6EE7B7" fontSize="11" fontFamily="monospace">PK id : INTEGER</text>
      <text x="326" y="104" fill="#FDE68A" fontSize="11" fontFamily="monospace">FK accountCode : TEXT</text>
      <text x="326" y="126" fill="#E2E8F0" fontSize="11" fontFamily="monospace">txCode : TEXT</text>
      <text x="326" y="148" fill="#E2E8F0" fontSize="11" fontFamily="monospace">txType : CREDIT | DEBIT</text>
      <text x="326" y="170" fill="#E2E8F0" fontSize="11" fontFamily="monospace">amount : INTEGER</text>
      <text x="326" y="192" fill="#E2E8F0" fontSize="11" fontFamily="monospace">merchantOrPeer : TEXT</text>
      <text x="326" y="214" fill="#E2E8F0" fontSize="11" fontFamily="monospace">note : TEXT</text>
      <text x="326" y="236" fill="#94A3B8" fontSize="11" fontFamily="monospace">txDate : TEXT</text>

      {/* Relation 1 -> 3 (dashed logical actor link) */}
      <path d="M 260 148 Q 286 148 286 266 L 700 266 L 700 226" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Table 3: mock_audit_records */}
      <rect x="594" y="44" width="224" height="180" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <rect x="594" y="44" width="224" height="34" rx="10" fill="#78350F" />
      <text x="706" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">mock_audit_records</text>
      <text x="608" y="100" fill="#FCD34D" fontSize="11" fontFamily="monospace">PK id : INTEGER</text>
      <text x="608" y="122" fill="#E2E8F0" fontSize="11" fontFamily="monospace">eventCode : TEXT</text>
      <text x="608" y="144" fill="#FDE68A" fontSize="11" fontFamily="monospace">actor : TEXT (username)</text>
      <text x="608" y="166" fill="#E2E8F0" fontSize="11" fontFamily="monospace">severity : INFO|WARN|HIGH</text>
      <text x="608" y="188" fill="#E2E8F0" fontSize="11" fontFamily="monospace">summary : TEXT</text>
      <text x="608" y="210" fill="#94A3B8" fontSize="11" fontFamily="monospace">createdAt : TEXT</text>
    </svg>
  );
}

export function ChapterDiagram({ chapterId }: { chapterId: string }) {
  switch (chapterId) {
    case 'ch-1':
      return (
        <svg viewBox="0 0 820 210" className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3">
          <rect x="20" y="25" width="210" height="72" rx="10" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
          <text x="125" y="54" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">LUỒNG BÌNH THƯỜNG</text>
          <text x="125" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11">Input: "khoa_tm" → Dữ liệu</text>

          <line x1="230" y1="61" x2="290" y2="61" stroke="#34D399" strokeWidth="2" />
          <rect x="290" y="25" width="275" height="72" rx="10" fill="#064E3B" fillOpacity="0.35" stroke="#10B981" strokeWidth="1.5" />
          <text x="427" y="53" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">TRUY VẤN GIỮ NGUYÊN CẤU TRÚC</text>
          <text x="427" y="74" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontFamily="monospace">WHERE username = 'khoa_tm'</text>

          <line x1="565" y1="61" x2="620" y2="61" stroke="#34D399" strokeWidth="2" />
          <rect x="620" y="25" width="180" height="72" rx="10" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
          <text x="710" y="54" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">KẾT QUẢ AN TOÀN</text>
          <text x="710" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11">Trả về đúng 1 bản ghi</text>

          <rect x="20" y="118" width="210" height="72" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.5" />
          <text x="125" y="147" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontWeight="700">KHI NỐI CHUỖI LỖI</text>
          <text x="125" y="168" textAnchor="middle" fill="#FFE4E6" fontSize="11">Input chứa nháy ' + lệnh SQL</text>

          <line x1="230" y1="154" x2="290" y2="154" stroke="#FB7185" strokeWidth="2" />
          <rect x="290" y="118" width="275" height="72" rx="10" fill="#4C0519" fillOpacity="0.45" stroke="#F43F5E" strokeWidth="1.5" />
          <text x="427" y="146" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontWeight="700">CẤU TRÚC LỆNH BỊ BIẾN ĐỔI</text>
          <text x="427" y="167" textAnchor="middle" fill="#FFE4E6" fontSize="11" fontFamily="monospace">WHERE username = '' OR '1'='1'</text>

          <line x1="565" y1="154" x2="620" y2="154" stroke="#FB7185" strokeWidth="2" />
          <rect x="620" y="118" width="180" height="72" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.5" />
          <text x="710" y="147" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontWeight="700">HẬU QUẢ</text>
          <text x="710" y="168" textAnchor="middle" fill="#E2E8F0" fontSize="11">Rò rỉ / Vượt qua bộ lọc</text>
        </svg>
      );

    case 'ch-2':
      return (
        <svg viewBox="0 0 820 190" className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3">
          <text x="410" y="28" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="700">
            GIẢI PHẪU MỘT CÂU TRUY VẤN SQL CHUẨN &amp; THỨ TỰ ƯU TIÊN LOGIC
          </text>
          <rect x="20" y="50" width="150" height="62" rx="8" fill="#1E3A8A" stroke="#60A5FA" />
          <text x="95" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">SELECT</text>
          <text x="95" y="96" textAnchor="middle" fill="#DBEAFE" fontSize="10">Chọn cột hiển thị</text>

          <rect x="186" y="50" width="150" height="62" rx="8" fill="#0F172A" stroke="#64748B" />
          <text x="261" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">FROM</text>
          <text x="261" y="96" textAnchor="middle" fill="#94A3B8" fontSize="10">Xác định bảng nguồn</text>

          <rect x="352" y="50" width="215" height="62" rx="8" fill="#064E3B" stroke="#34D399" />
          <text x="459" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">WHERE (Điều kiện lọc)</text>
          <text x="459" y="96" textAnchor="middle" fill="#A7F3D0" fontSize="10">Đánh giá TRUE / FALSE từng dòng</text>

          <rect x="583" y="50" width="215" height="62" rx="8" fill="#78350F" stroke="#FBBF24" />
          <text x="690" y="76" textAnchor="middle" fill="#FEF3C7" fontSize="12" fontWeight="700">AND ưu tiên hơn OR</text>
          <text x="690" y="96" textAnchor="middle" fill="#FDE68A" fontSize="10">A OR B AND C = A OR (B AND C)</text>

          <rect x="20" y="130" width="778" height="42" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="409" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace">
            SELECT account_code, balance FROM mock_accounts WHERE status = 'ACTIVE' AND role = 'VIP'
          </text>
        </svg>
      );

    case 'ch-3':
      return (
        <svg viewBox="0 0 820 220" className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3">
          <text x="205" y="28" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700">TRƯỚC KHI NỐI CHUỖI (KỲ VỌNG)</text>
          <rect x="20" y="42" width="370" height="150" rx="10" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
          <text x="205" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">WHERE username = [ STRING_LITERAL ]</text>
          <rect x="55" y="94" width="300" height="36" rx="6" fill="#064E3B" fillOpacity="0.4" stroke="#10B981" />
          <text x="205" y="116" textAnchor="middle" fill="#A7F3D0" fontSize="11">Ranh giới Data được đóng kín bởi cặp nháy '...'</text>
          <text x="205" y="160" textAnchor="middle" fill="#94A3B8" fontSize="11">Cây cú pháp (AST) có đúng 1 nhánh so sánh</text>

          <text x="615" y="28" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontWeight="700">SAU KHI BỊ THOÁT NGỮ CẢNH (VULNERABLE)</text>
          <rect x="430" y="42" width="370" height="150" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.5" />
          <text x="615" y="74" textAnchor="middle" fill="#FFE4E6" fontSize="11" fontFamily="monospace">WHERE (username = '') OR ('1'='1')</text>
          <rect x="455" y="94" width="135" height="36" rx="6" fill="#1E293B" stroke="#64748B" />
          <text x="522" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="10">Nháy ' đóng sớm</text>
          <rect x="605" y="94" width="175" height="36" rx="6" fill="#881337" stroke="#FB7185" />
          <text x="692" y="116" textAnchor="middle" fill="#FFE4E6" fontSize="10">OR '1'='1' thành Mã lệnh</text>
          <text x="615" y="160" textAnchor="middle" fill="#FDA4AF" fontSize="11">AST bị biến dạng: thêm nhánh OR luôn ĐÚNG</text>
        </svg>
      );

    case 'ch-4':
      return (
        <svg viewBox="0 0 820 210" className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3">
          <text x="410" y="26" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="700">
            PHÂN LOẠI CÁC NHÓM LỖ HỔNG SQL INJECTION TRONG HỌC THUẬT
          </text>
          {[
            { x: 20, y: 46, title: 'Auth & Boolean-based', sub: 'Biểu thức Đúng/Sai', color: '#3B82F6' },
            { x: 288, y: 46, title: 'Error-based SQLi', sub: 'Rò rỉ thông báo lỗi DB', color: '#F59E0B' },
            { x: 556, y: 46, title: 'UNION-based SQLi', sub: 'Ghép dữ liệu bảng khác', color: '#EF4444' },
            { x: 150, y: 126, title: 'Time-based Blind', sub: 'Suy luận qua độ trễ', color: '#8B5CF6' },
            { x: 430, y: 126, title: 'Second-Order SQLi', sub: 'Lưu DB rồi nối chuỗi sau', color: '#EC4899' },
          ].map((item) => (
            <g key={item.title}>
              <rect x={item.x} y={item.y} width="244" height="64" rx="10" fill="#0F172A" stroke={item.color} strokeWidth="1.5" />
              <text x={item.x + 122} y={item.y + 28} textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">
                {item.title}
              </text>
              <text x={item.x + 122} y={item.y + 48} textAnchor="middle" fill="#94A3B8" fontSize="10.5">
                {item.sub}
              </text>
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 820 205" className="w-full h-auto rounded-xl bg-[#050810] border border-slate-800/90 p-3">
          <text x="410" y="26" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700">
            KIẾN TRÚC PHÒNG THỦ ĐA TẦNG (DEFENSE IN DEPTH)
          </text>
          <rect x="20" y="48" width="180" height="120" rx="10" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
          <text x="110" y="78" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">LỚP 1: VALIDATION</text>
          <text x="110" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">Zod Allowlist</text>
          <text x="110" y="122" textAnchor="middle" fill="#94A3B8" fontSize="10">Kiểm tra kiểu &amp; độ dài</text>

          <rect x="220" y="48" width="190" height="120" rx="10" fill="#064E3B" fillOpacity="0.4" stroke="#10B981" strokeWidth="2" />
          <text x="315" y="78" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">LỚP 2: PREPARED (?)</text>
          <text x="315" y="102" textAnchor="middle" fill="#ECFDF5" fontSize="10.5">Parameterized Query</text>
          <text x="315" y="122" textAnchor="middle" fill="#A7F3D0" fontSize="10">Cố định cấu trúc SQL</text>
          <text x="315" y="142" textAnchor="middle" fill="#6EE7B7" fontSize="10">(Chặn gốc SQLi)</text>

          <rect x="430" y="48" width="180" height="120" rx="10" fill="#0F172A" stroke="#8B5CF6" strokeWidth="1.5" />
          <text x="520" y="78" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontWeight="700">LỚP 3: PRIVILEGE</text>
          <text x="520" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">Least Privilege</text>
          <text x="520" y="122" textAnchor="middle" fill="#94A3B8" fontSize="10">Giới hạn quyền DB</text>

          <rect x="630" y="48" width="170" height="120" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="715" y="78" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700">LỚP 4: AUDIT</text>
          <text x="715" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">Safe Error + Log</text>
          <text x="715" y="122" textAnchor="middle" fill="#94A3B8" fontSize="10">Ẩn stack trace DB</text>
        </svg>
      );
  }
}
