// 一言代码
import axios from 'axios';

type HitokotoResponse = string;

/**
 * @returns Promise<string> 一言文本内容
 */
export const getHitokoto = async (): Promise<string> => {
    try {
        const response = await axios.get<HitokotoResponse>(
            'https://v1.hitokoto.cn/?encode=text',
            {
                responseType: 'text'
            }
        );
        return response.data;
    } catch (error) {
        return '获取一言失败，请稍后再试~';
    }
};