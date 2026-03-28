/**
 * 占卜結果資料集中區
 * 開發者可以在此處新增、修改或刪除占卜結果，無須改動核心邏輯。
 */
const fortuneData = [
    {
        type: "大吉",
        emoji: "🌟",
        color: "#f1c40f",
        description: "星辰為你指路，萬事順遂，今天是充滿奇蹟的一天！",
        details: {
            work: "靈感爆棚，長官及客戶對你讚譽有加，計畫推動毫無阻力。",
            study: "記憶力驚人，隨便看都能抓住重點，逢考必過。",
            love: "魅力四射，可能會有意想不到的浪漫邂逅或被告白。",
            money: "財神眷顧，投資精準或抽獎有高機率獲得意外之財。"
        },
        conclusion: "遇到好機會就勇敢抓住吧，幸運女神站在你這邊！"
    },
    {
        type: "中吉",
        emoji: "🍀",
        color: "#2ecc71",
        description: "穩步向前，雖然沒有大起大落，但一切都在往好的方向發展。",
        details: {
            work: "按部就班完成任務，能夠獲得穩定的成就感與同儕認可。",
            study: "付出就有收穫，非常適合複習過去不熟的章節。",
            love: "平淡是福，和伴侶/心儀對象有著溫馨自然的交流。",
            money: "收支平衡且有盈餘，或許能得到不錯的理財建議。"
        },
        conclusion: "保持微笑，好的氣場自然會把好運吸引過來！😊"
    },
    {
        type: "小吉",
        emoji: "☀️",
        color: "#f39c12",
        description: "生活中有著微小但確切的幸福，正等著你去發現。",
        details: {
            work: "工作順暢，可能會得到同事適時的暖心幫助或下午茶。",
            study: "解開了一個卡很久的難題，心情舒暢。",
            love: "收到對方的一個微笑、暖心訊息或貼心小舉動。",
            money: "可能會撿到零錢，或是買東西時剛好遇到打折優惠。"
        },
        conclusion: "一杯好喝的飲料或一片好吃的蛋糕，就能讓你開心一整天！"
    },
    {
        type: "平",
        emoji: "🍃",
        color: "#3498db",
        description: "無風無浪、歲月靜好的一天。適合靜下心來傾聽自己。",
        details: {
            work: "例行公事正常運作，沒有特別的煩惱與波折。",
            study: "按照原訂計畫進行，進度不快也不慢。",
            love: "順其自然，有時候給彼此一點個人空間也是種浪漫。",
            money: "守成為主，不宜進行高風險投資，穩紮穩打最好。"
        },
        conclusion: "平安就是福，好好享受這得來不易的寧靜時光吧。"
    },
    {
        type: "末吉",
        emoji: "🌱",
        color: "#1abc9c",
        description: "先苦後甘，現在的每一次努力都會在未來開花結果。",
        details: {
            work: "挑戰不少，但只要咬牙撐過就會學到寶貴的經驗。",
            study: "容易遇到瓶頸，建議換個環境或嘗試不同的學習方法。",
            love: "雙方可能有些小摩擦，耐心傾聽並溫和溝通是唯一解藥。",
            money: "會有必要的開支，別心疼，當作是投資自己未來的底氣。"
        },
        conclusion: "冬天來了，春天還會遠嗎？給自己一點掌聲，繼續加油！"
    },
    {
        type: "小凶",
        emoji: "🌧️",
        color: "#95a5a6",
        description: "稍微有些不順心的一天，你需要多點耐心與深呼吸。",
        details: {
            work: "容易遇到溝通不良，寄出信件及訊息前記得多檢查一次。",
            study: "精神不濟效率差，早點休息絕對比盲目硬撐來得有效。",
            love: "小心無心之言惹對方生氣，今天信奉「少說多聽」原則。",
            money: "可能會破點小財（例如弄丟悠遊卡、飲料打翻或小罰單）。"
        },
        conclusion: "倒楣事笑一笑就過去了，睡一覺明天又是一條好漢！"
    },
    {
        type: "大凶",
        emoji: "⚡",
        color: "#e74c3c",
        description: "水逆來襲？今天千萬要低調行事，安全與謹慎第一。",
        details: {
            work: "可能會遇到豬隊友出包或突發狀況，千萬要保持冷靜應對。",
            study: "完全讀不進去，乾脆去運動流汗放鬆一下腦袋。",
            love: "極易產生重大誤會或爭吵，今天是單身狗的勝利之日。",
            money: "錢包要看緊，不管看到什麼限時特價都絕對不要衝動購物！"
        },
        conclusion: "衰到深處無怨尤，觸底就會反彈啦！今天早點上床睡覺保平安。"
    },
    {
        type: "桃花爆棚",
        emoji: "💖",
        color: "#fd79a8",
        description: "愛情警報！今天是散發致命吸引力、人見人愛的一天。",
        details: {
            work: "因為人緣極佳，跨部門溝通與工作推動異常順利。",
            study: "可能會有人主動跑來要教你重點，或向你請教問題。",
            love: "準備好接收愛慕的眼神！單身者有極大機率脫單或遇到好感對象。",
            money: "容易收到小禮物、被請客，或是意外賺到人情紅利。"
        },
        conclusion: "大膽展現自己的魅力吧，你今天就是全場的唯一主角！"
    },
    {
        type: "財神點名",
        emoji: "🤑",
        color: "#e67e22",
        description: "金光閃閃！今天你對各種財富的嗅覺與運氣特別靈敏。",
        details: {
            work: "有望獲得獎金、被長官暗示加薪，或談成金額可觀的大案子。",
            study: "找到價值極高且免費的學習資源，幫你省下一大筆補習費。",
            love: "另一半可能會給你強大的物質支援，或是帶你去吃頓大餐驚喜。",
            money: "正財偏財都很旺，手氣極佳，連發票都有機會中獎！"
        },
        conclusion: "苟富貴，勿相忘！記得做點零錢捐款或善事分享好運喔。"
    },
    {
        type: "靈感爆發",
        emoji: "💡",
        color: "#9b59b6",
        description: "腦洞大開，今天是你可以用創意改變世界（或自己）的一天。",
        details: {
            work: "想出顛覆性的絕妙點子，讓團隊所有人對你刮目相看。",
            study: "邏輯融會貫通，突然看懂了以前死活不懂的三顆星難題。",
            love: "能規劃出超棒且獨特的約會行程，創意滿分討對方歡心。",
            money: "知識與創意就是財富，你腦袋裡的點子具有極高的商業潛力。"
        },
        conclusion: "快把腦袋裡突然閃過的任何想法寫下來，那都是未來的純金啊！"
    }
];

// 取得 DOM 元素
const startSection = document.getElementById('start-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const canvas = document.getElementById('magic-circle');

/**
 * 初始化：透過 Canvas 繪製專屬魔法陣
 * 這樣就不需要額外載入外部圖片，提升效能與減少對外連線
 */
function drawMagicCircle() {
    if (!canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    // 清空畫布
    ctx.clearRect(0, 0, width, height);
    
    // 設定畫筆樣式，增加發光效果
    const primaryColor = '#f9d423';
    const secondaryColor = '#ff416c';
    
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = primaryColor;

    // 繪製最外圈圓形
    ctx.beginPath();
    ctx.arc(centerX, centerY, 100, 0, Math.PI * 2);
    ctx.stroke();

    // 繪製內圈圓形
    ctx.beginPath();
    ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
    ctx.stroke();

    // 繪製六芒星
    function drawHexagram() {
        const radius = 100;

        // 畫第一個正三角形
        ctx.beginPath();
        for(let i=0; i<3; i++) {
            const angle = (i * 120 - 90) * Math.PI / 180;
            const px = centerX + radius * Math.cos(angle);
            const py = centerY + radius * Math.sin(angle);
            if(i===0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        // 畫第二個倒三角形
        ctx.beginPath();
        for(let i=0; i<3; i++) {
            const angle = (i * 120 + 90) * Math.PI / 180;
            const px = centerX + radius * Math.cos(angle);
            const py = centerY + radius * Math.sin(angle);
            if(i===0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
    }
    drawHexagram();

    // 在魔法陣周圍畫上點綴的小星點
    for(let i=0; i<12; i++) {
        const angle = i * 30 * Math.PI / 180;
        const px = centerX + 90 * Math.cos(angle);
        const py = centerY + 90 * Math.sin(angle);
        
        ctx.beginPath();
        ctx.arc(px, py, i % 2 === 0 ? 3 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = (i % 3 === 0) ? secondaryColor : '#fff';
        ctx.fill();
    }
}

// 啟動繪製
drawMagicCircle();

/**
 * 按鈕點擊後觸發抽籤邏輯
 */
drawBtn.addEventListener('click', () => {
    // 增加按鈕的視覺震動回饋與狀態防止連點
    drawBtn.classList.add('shaking');
    drawBtn.textContent = '命運揭曉中...';
    drawBtn.disabled = true;
    drawBtn.style.cursor = 'wait';

    // 模擬命運計算的時間（1.5秒），增加神秘感與期待感
    setTimeout(() => {
        // 狀態復原
        drawBtn.classList.remove('shaking');
        drawBtn.textContent = '抽取命運';
        drawBtn.disabled = false;
        drawBtn.style.cursor = 'pointer';
        
        // 進入顯示結果流程
        displayFortuneResult();
    }, 1500);
});

/**
 * 重置占卜，返回首頁
 */
retryBtn.addEventListener('click', () => {
    // 隱藏結果區
    resultSection.classList.add('hidden');
    resultSection.classList.remove('fade-in');
    
    // 顯示首頁區並帶有淡入動畫
    startSection.classList.remove('hidden');
    // 強制重啟動畫機制的簡單技巧 (reflow)
    void startSection.offsetWidth; 
    startSection.classList.add('fade-in');
});

/**
 * 隨機抽取運勢並渲染到畫面上
 */
function displayFortuneResult() {
    // 1. 隨機取得結果
    const randomIndex = Math.floor(Math.random() * fortuneData.length);
    const result = fortuneData[randomIndex];

    // 2. 將資料套用到對應的 DOM 元素上
    const titleElement = document.getElementById('result-type');
    titleElement.textContent = result.type;
    titleElement.style.color = result.color;
    
    document.getElementById('result-emoji').textContent = result.emoji;
    document.getElementById('result-desc').textContent = result.description;
    document.getElementById('detail-work').textContent = result.details.work;
    document.getElementById('detail-study').textContent = result.details.study;
    document.getElementById('detail-love').textContent = result.details.love;
    document.getElementById('detail-money').textContent = result.details.money;
    document.getElementById('result-conclusion').textContent = result.conclusion;

    // 3. 切換畫面狀態
    startSection.classList.add('hidden');
    startSection.classList.remove('fade-in');
    
    resultSection.classList.remove('hidden');
    void resultSection.offsetWidth; // 確保重繪以觸發動畫
    resultSection.classList.add('fade-in');
}
