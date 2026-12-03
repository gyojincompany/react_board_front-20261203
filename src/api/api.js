
const API_BASE_URL = "http://localhost:8080";

// 공통 API 요청 함수
export async function apiRequest(url, options = {}) {
    const response = await fetch(
        `${API_BASE_URL}${url}`,
        {
            ...options,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        }
    );

    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `요청 실패: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();

    return text ? JSON.parse(text) : null;
}

// 게시판 전체 조회
export const getBoardList = () => {
    return apiRequest("/api/board");
};

// 게시글 상세 조회
export const getBoard = (id) => {
    return apiRequest(`/api/board/${id}`);
};

// 게시글 등록
export const createBoard = (board) => {
    return apiRequest("/api/board", {
        method: "POST",
        body: JSON.stringify(board)
    });
};

// 게시글 삭제
export const deleteBoard = async (id) => {
    const response = await fetch(
        `http://localhost:8080/api/board/${id}`,
        {
            method: "DELETE",
            credentials: "include"
        }
    );

    if (!response.ok) {
        throw new Error("게시글 삭제 실패");
    }

    return true;
};

// 게시글 수정
export const updateBoard = (id, board) => {
    return apiRequest(`/api/board/${id}`,
        {
            method:"PUT",
            body: JSON.stringify({
                title : board.title,
                content : board.content
            })
        }
    )
};

// 회원가입
export const signup = (user) => {
    return apiRequest("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(user)
    });
};

// 로그인
export const login = (user) => {
    const formData = new URLSearchParams();

    formData.append("username", user.username);
    formData.append("password", user.password);

    return fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        credentials: "include",
        body: formData
    });
};

// 로그인 사용자 확인
export const getLoginUser = () => {
    return apiRequest("/api/auth/me");
};
