export function saveTokens(accessToken: string, refreshToken: string) {
    sessionStorage.setItem('accessToken', accessToken)
    sessionStorage.setItem('refreshToken', refreshToken)
}