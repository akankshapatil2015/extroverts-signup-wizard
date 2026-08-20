const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

export async function requestOtp(email: string) {
    await delay(1000);
    if (email.toLowerCase() === "error@test.com") throw new Error("We couldn't send your code. Please check your email and try again.");
    return { success: true, demoOtp: "123456" };
}
export async function verifyOtp(otp: string) {
    await delay(800);
    if (otp !== "123456") throw new Error("That code is incorrect. Please try again.");
    return { success: true };
}
export async function submitProfile(data: unknown) {
    await delay(1200);
    const email = typeof data === "object" && data !== null && "email" in data ? String((data as { email?: unknown }).email ?? "") : "";
    if (email.toLowerCase() === "fail@test.com") throw new Error("We couldn't complete your profile. Please retry.");
    return { success: true };
}
