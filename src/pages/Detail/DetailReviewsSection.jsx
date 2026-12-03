import './DetailReviewsSection.css';
import { useState, useMemo } from 'react';
import { MessageSquarePlus, ShieldCheck } from 'lucide-react';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Minh Khôi',
    country: 'Việt Nam',
    score: '10',
    comment:
      'Phòng sạch sẽ, ngăn nắp, vị trí thuận tiện đi lại và nhân viên hỗ trợ rất nhiệt tình.',
  },
  {
    id: 'rev-2',
    author: 'Thu Hà',
    country: 'Việt Nam',
    score: '9,2',
    comment:
      'Không gian yên tĩnh, đầy đủ tiện nghi cơ bản, mức giá hợp lý so với chất lượng.',
  },
];

function DetailReviewsSection({ stay }) {
  const baseScore = Number(stay?.rating || 9.2);
  const formattedBase = String(baseScore).replace('.', ',');

  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [filterScore, setFilterScore] = useState('all');
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerComment, setReviewerComment] = useState('');

  const categories = useMemo(
    () => [
      { label: 'Nhân viên phục vụ', score: formattedBase, pct: 95 },
      { label: 'Tiện nghi', score: formattedBase, pct: 92 },
      { label: 'Sạch sẽ', score: '9,5', pct: 95 },
      { label: 'Thoải mái', score: formattedBase, pct: 93 },
      { label: 'Đáng giá tiền', score: '9,0', pct: 90 },
      { label: 'Địa điểm', score: '9,4', pct: 94 },
      { label: 'WiFi miễn phí', score: '10', pct: 100 },
    ],
    [formattedBase]
  );

  const filteredReviews = useMemo(() => {
    if (filterScore === 'high') {
      return reviews.filter((r) => parseFloat(String(r.score).replace(',', '.')) >= 9.0);
    }
    return reviews;
  }, [reviews, filterScore]);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const created = {
      id: `rev-${Date.now()}`,
      author: reviewerName.trim(),
      country: 'Việt Nam',
      score: '9,5',
      comment: reviewerComment.trim(),
    };
    setReviews((prev) => [created, ...prev]);
    setReviewerName('');
    setReviewerComment('');
  };

  return (
    <section className="detail-reviews-section" id="section-reviews">
      <div className="detail-reviews-top">
        <div className="detail-reviews-summary-left">
          <div className="detail-reviews-score-badge">{formattedBase}</div>
          <div>
            <strong>{stay?.ratingText || 'Tuyệt vời'}</strong>
            <span>{(stay?.reviews || 120) + reviews.length - 2} đánh giá</span>
          </div>
        </div>

        <div className="detail-reviews-verified">
          <ShieldCheck size={16} />
          <span>Đánh giá hiển thị cho {stay?.name || 'chỗ nghỉ'}</span>
        </div>
      </div>

      <div className="detail-categories-block">
        <h3>Hạng mục:</h3>
        <div className="detail-categories-grid">
          {categories.map((cat) => (
            <div className="detail-cat-item" key={cat.label}>
              <div className="detail-cat-row">
                <span>{cat.label}</span>
                <strong>{cat.score}</strong>
              </div>
              <div className="detail-cat-bar">
                <div
                  className="detail-cat-fill"
                  style={{ width: `${cat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-reviews-filter-row">
        <span>Lọc đánh giá:</span>
        <select
          value={filterScore}
          onChange={(e) => setFilterScore(e.target.value)}
          aria-label="Lọc điểm đánh giá"
        >
          <option value="all">Tất cả đánh giá ({reviews.length})</option>
          <option value="high">Điểm cao từ 9,0 trở lên</option>
        </select>
      </div>

      <div className="detail-reviews-list">
        {filteredReviews.map((item) => (
          <article className="detail-review-item" key={item.id}>
            <div className="detail-review-item-head">
              <div className="detail-review-user">
                <span className="detail-review-avatar">
                  {item.author[0]?.toUpperCase() || 'K'}
                </span>
                <div>
                  <strong>{item.author}</strong>
                  <span>{item.country}</span>
                </div>
              </div>
              <span className="detail-review-item-score">{item.score}</span>
            </div>
            <p className="detail-review-comment">“{item.comment}”</p>
          </article>
        ))}
      </div>

      <form className="detail-add-review-form" onSubmit={handleAddReview}>
        <h4>
          <MessageSquarePlus size={16} />
          <span>Viết nhận xét của bạn</span>
        </h4>
        <div className="detail-review-inputs">
          <input
            type="text"
            placeholder="Tên của bạn"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Chia sẻ trải nghiệm lưu trú của bạn..."
            value={reviewerComment}
            onChange={(e) => setReviewerComment(e.target.value)}
          />
          <button type="submit">Gửi đánh giá</button>
        </div>
      </form>
    </section>
  );
}

export default DetailReviewsSection;