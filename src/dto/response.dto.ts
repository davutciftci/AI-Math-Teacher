export interface UserDto {
    id: string;
    name: string;
    email: string;
}

export interface AuthResponseDto {
    status: "success" | "error";
    token?: string;
    message?: string;
}

export interface ProfileResponseDto {
    status: "success" | "error";
    user?: UserDto;
    message?: string;
}

export interface AskResponseDto {
    status: "success" | "error";
    comment?: string;
    message?: string;
}

export interface ErrorResponseDto {
    status: "error";
    message: string;
}

export interface SuccessResponseDto<T = unknown> {
    status: "success";
    data?: T;
}
