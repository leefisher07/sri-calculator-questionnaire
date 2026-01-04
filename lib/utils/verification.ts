/**
 * 验证码验证状态管理
 */

/**
 * 检查用户是否已验证（用于完整版测评）
 */
export function isVerified(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const data = localStorage.getItem('sri-verification');
    if (!data) return false;

    const { verifiedUntil } = JSON.parse(data);
    return Date.now() < verifiedUntil;
  } catch (error) {
    console.error('验证状态检查失败:', error);
    return false;
  }
}

/**
 * 清除验证状态
 */
export function clearVerification() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('sri-verification');
}

/**
 * 获取验证剩余时间（毫秒）
 */
export function getVerificationTimeRemaining(): number {
  if (typeof window === 'undefined') return 0;

  try {
    const data = localStorage.getItem('sri-verification');
    if (!data) return 0;

    const { verifiedUntil } = JSON.parse(data);
    return Math.max(0, verifiedUntil - Date.now());
  } catch (error) {
    return 0;
  }
}
