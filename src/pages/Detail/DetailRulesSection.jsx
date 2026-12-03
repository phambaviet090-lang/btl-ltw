import './DetailRulesSection.css';
import {
  LogIn,
  LogOut,
  Info,
  Baby,
  Users,
  PawPrint,
  PartyPopper,
} from 'lucide-react';

function DetailRulesSection({ stay, onSelectRooms }) {
  return (
    <section className="detail-rules-section" id="section-rules">
      <div className="detail-rules-head">
        <div>
          <h2>Quy tắc chung</h2>
          <p>
            {stay?.name || 'Chỗ nghỉ'} nhận yêu cầu đặc biệt — bạn có thể gửi yêu cầu ở
            bước đặt phòng kế tiếp.
          </p>
        </div>

        <button
          type="button"
          className="detail-jump-rooms-btn"
          onClick={onSelectRooms}
        >
          Xem phòng trống
        </button>
      </div>

      <div className="detail-rules-table">
        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <LogIn size={16} />
            <span>Nhận phòng</span>
          </div>
          <div className="detail-rule-value">Từ 14:00 (hỗ trợ nhận phòng linh hoạt)</div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <LogOut size={16} />
            <span>Trả phòng</span>
          </div>
          <div className="detail-rule-value">Trước 12:00</div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <Info size={16} />
            <span>Hủy đặt phòng / Trả trước</span>
          </div>
          <div className="detail-rule-value">
            Chính sách hủy và thanh toán trước áp dụng tùy theo từng hạng phòng bạn chọn.
          </div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <Baby size={16} />
            <span>Trẻ em và giường</span>
          </div>
          <div className="detail-rule-value">
            <p>Phù hợp cho mọi lứa tuổi khi đi cùng gia đình.</p>
            <p>
              Vui lòng kiểm tra sức chứa tối đa của từng hạng phòng (tối đa{' '}
              {stay?.maxGuests || 2} khách/phòng) trước khi đặt.
            </p>
          </div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <Users size={16} />
            <span>Không giới hạn độ tuổi</span>
          </div>
          <div className="detail-rule-value">
            Không có yêu cầu giới hạn độ tuổi khi làm thủ tục nhận phòng.
          </div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <PawPrint size={16} />
            <span>Vật nuôi</span>
          </div>
          <div className="detail-rule-value">
            Vui lòng liên hệ trước với chỗ nghỉ nếu bạn có nhu cầu mang theo thú cưng.
          </div>
        </div>

        <div className="detail-rule-row">
          <div className="detail-rule-label">
            <PartyPopper size={16} />
            <span>Tiệc tùng</span>
          </div>
          <div className="detail-rule-value">
            Không tổ chức tiệc tùng hoặc sự kiện gây ồn ào trong khuôn viên.
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetailRulesSection;