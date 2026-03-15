import jwt from 'jsonwebtoken';

export async function generateTokens(id: string): Promise<{ accessToken: string, refreshToken: string }> {
    const accessToken: string = jwt.sign({ userId: id }, process.env.ACCESS_TOKEN_SECRET as string, { expiresIn: '15m' } );

    const refreshToken: string = jwt.sign({ userId: id }, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d' });

    return { accessToken, refreshToken };
}