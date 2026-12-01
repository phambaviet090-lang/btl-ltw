import './WhyChooseNestly.css';
import { CalendarCheck2, ShieldCheck, BadgePercent, Headset } from 'lucide-react';

const FEATURES = [
    {
        icon: CalendarCheck2,
        tag: 'Linh hoạt',
        accentClass: 'accent-blue',
        title: 'Giữ phòng trước, trả tiền sau',
        description: 'Đặt giữ chỗ ngay hôm nay, thanh toán trực tiếp khi nhận phòng và miễn phí hủy trước 24 giờ.'
    },
    {
        icon: ShieldCheck,
        tag: 'Xác thực',
        accentClass: 'accent-green',
        title: '100% ảnh & đánh giá thực tế',
        description: 'Mọi chỗ nghỉ đều được kiểm duyệt thông tin, chỉ khách đã trải nghiệm mới có thể đánh giá.'
    },
    {
        icon: BadgePercent,
        tag: 'Minh bạch',
        accentClass: 'accent-amber',
        title: 'Giá trọn gói, không phí ẩn',
        description: 'Hiển thị rõ ràng chi phí từng đêm ngay từ đầu, giúp bạn chủ động ngân sách cho kỳ nghỉ.'
    },
    {
        icon: Headset,
        tag: 'Đồng hành',
        accentClass: 'accent-purple',
        title: 'Hỗ trợ du khách Việt 24/7',
        description: 'Đội ngũ tư vấn bản địa luôn sẵn sàng giải đáp và xử lý phát sinh trong suốt chuyến đi.'
    }
];

function WhyChooseNestly() {
    return (
        <section className="why-nestly-section">
            <div className="container">
                <div className="why-nestly-header">
                    <div>
                        <span className="why-nestly-eyebrow">TRẢI NGHIỆM KHÁC BIỆT</span>
                        <h2>An tâm đặt phòng cùng Nestly</h2>
                    </div>
                    <p>
                        Nền tảng kết nối chỗ nghỉ chất lượng tại Việt Nam với tiêu chí rõ ràng, tiện lợi và tận tâm.
                    </p>
                </div>

                <div className="why-nestly-grid">
                    {FEATURES.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <article
                                key={item.title}
                                className={`why-nestly-card ${item.accentClass}`}
                            >
                                <div className="why-card-top">
                                    <div className="why-icon-box">
                                        <IconComponent size={22} strokeWidth={2.2} />
                                    </div>
                                    <span className="why-card-tag">{item.tag}</span>
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WhyChooseNestly;