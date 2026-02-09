
/**
 * AI Service for Libuli App
 * Handles interaction with LLM APIs (OpenAI/DeepSeek compatible) and local fallbacks.
 */

import useSettingsStore from '../store/useSettingsStore';

// MOCK DATA for Regional Reference (Offline)
const REGIONAL_reference = {
    'default': { '婚宴': '200-500', '生日': '100-300', '满月': '100-300', '乔迁': '200-500', '白事': '100-500', '压岁钱': '100-500' },
    '一线城市': { '婚宴': '800-2000', '生日': '500-1000', '满月': '500-1000', '乔迁': '500-1000', '白事': '500-2000', '压岁钱': '200-1000' },
    '二线城市': { '婚宴': '500-1000', '生日': '300-500', '满月': '300-500', '乔迁': '300-600', '白事': '300-800', '压岁钱': '200-500' }
};

export const AIService = {
    /**
     * Get return gift suggestion based on history
     */
    async getReturnGiftSuggestion(contactName, history, lastReceivedAmount) {
        const { apiKey } = useSettingsStore.getState();

        if (!apiKey) {
            // Offline fallback: Simple rule-based suggestion
            const suggested = Math.ceil(Number(lastReceivedAmount) * 1.0 / 100) * 100; // Round up to nearest 100
            return {
                suggestion: `${suggested} - ${suggested + 100}`,
                reason: "根据本地历史数据（回礼通常不低于收礼金额），建议金额供参考。"
            };
        }

        try {
            const prompt = `
        我收到 ${contactName} 的礼金 ${lastReceivedAmount}元。
        历史往来：${JSON.stringify(history)}。
        请根据中国传统人情习俗，给出一个合理的回礼金额范围和简单的理由（50字以内）。
      `;

            return await callLLM(prompt, apiKey);
        } catch (error) {
            console.error("AI API Error:", error);
            return { suggestion: "N/A", reason: "AI服务暂时不可用，请检查网络或Key。" };
        }
    },

    /**
     * Analyze Reciprocity
     */
    async analyzeReciprocity(contactName, receivedTotal, givenTotal) {
        const { apiKey } = useSettingsStore.getState();
        const diff = givenTotal - receivedTotal;

        if (!apiKey) {
            // Offline Logic
            if (Math.abs(diff) < 100) return "人情大致平衡";
            if (diff > 0) return `你多付出了 ${diff} 元`;
            return `对方多付出了 ${Math.abs(diff)} 元`;
        }

        const prompt = `
      我和 ${contactName} 的人情往来如下：
      我收到的总额：${receivedTotal}元
      我给出的总额：${givenTotal}元
      请简要分析我们的人情对等状态（"是否欠人情"或"是否待回礼"），一句话即可。
    `;

        try {
            const res = await callLLM(prompt, apiKey);
            return res.analysis || res; // Adapt based on actual return format
        } catch (e) {
            return "无法连接AI分析";
        }
    },

    /**
     * Regional Gift Reference (Offline Preferred)
     */
    getRegionalReference(cityTier, type) {
        // This functionality is requested to be offline/private primarily
        const tierData = REGIONAL_reference[cityTier] || REGIONAL_reference['default'];
        return tierData[type] || '200-500';
    }
};

async function callLLM(prompt, apiKey) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo", // Or user configured model
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7
        })
    });

    const data = await response.json();
    if (data.choices && data.choices[0]) {
        return data.choices[0].message.content; // Simplify for now
    }
    throw new Error("Invalid API Response");
}
