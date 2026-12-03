
import { useState } from "react";
import "./BoardEdit.css";

function BoardEdit({ board, onSave, onCancel }) {

    // 기존 게시글 제목과 내용 불러오기
    const [title, setTitle] = useState(board.title);
    const [content, setContent] = useState(board.content);

    // 수정 완료
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("제목을 입력하세요.");
            return;
        }

        if (!content.trim()) {
            alert("내용을 입력하세요.");
            return;
        }

        onSave({
            title: title,
            content: content
        });
    };

    return (
        <div className="edit-container">

            <div className="edit-header">
                <div>
                    <span className="edit-label">BOARD MANAGEMENT</span>
                    <h2>게시글 수정</h2>
                    <p>작성한 게시글의 제목과 내용을 수정할 수 있습니다.</p>
                </div>

                <div className="edit-icon">✏️</div>
            </div>

            <form onSubmit={handleSubmit}>

                <div className="edit-card">

                    <div className="edit-form-group">
                        <label>게시글 번호</label>
                        <div className="edit-board-id">
                            #{board.id}
                        </div>
                    </div>

                    <div className="edit-form-group">
                        <label htmlFor="edit-title">제목</label>

                        <input
                            id="edit-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="게시글 제목을 입력하세요."
                        />
                    </div>

                    <div className="edit-form-group">
                        <label htmlFor="edit-content">내용</label>

                        <textarea
                            id="edit-content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="게시글 내용을 입력하세요."
                            rows="12"
                        />
                    </div>

                    <div className="edit-info">
                        <span>ⓘ</span>
                        수정 완료 버튼을 누르면 변경 내용이 저장됩니다.
                    </div>

                    <div className="edit-buttons">

                        <button
                            type="button"
                            className="edit-cancel-btn"
                            onClick={onCancel}
                        >
                            취소
                        </button>

                        <button
                            type="submit"
                            className="edit-save-btn"
                        >
                            수정 완료
                        </button>

                    </div>

                </div>

            </form>

        </div>
    );
}

export default BoardEdit;
