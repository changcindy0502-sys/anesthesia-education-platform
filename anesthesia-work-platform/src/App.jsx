import React, { useState, useEffect } from 'react';
import { 
  BookOpen, CheckCircle2, AlertCircle, ArrowRight, 
  Home, QrCode, Download, ExternalLink, Layers, RefreshCw, Folder,
  BarChart3, Users, Star, FileText, Check, ChevronDown, ChevronUp, Copy, Eye, Search, Filter, Trash2, Calendar
} from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState('/'); 
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    courseName: '麻醉紀錄e化 NP00護理紀錄操作流程',
    courseDate: '2026-03-30',
    instructor: '張醫師 / 王護理長',
    creatorName: '林小芬',
    creatorId: '4375',
    organizer: '麻醉部護理組',
    location: '第一會議室',
    description: '本課程旨在提升同仁對麻醉紀錄e化與NP00護理紀錄之操作熟練度與正確性。',
    note: '請提前5分鐘簽到'
  });

  const [questions, setQuestions] = useState([
    { id: 1, text: '關於NP00護理紀錄操作，下列敘述何者正確？', optA: 'A. 僅需於術後記錄即可', optB: 'B. 應即時且正確記錄各項生理數值與用藥', optC: 'C. 錯置紀錄不需進行修正', optD: 'D. 無須點選確認鍵', correct: 'B', points: 20 },
    { id: 2, text: '麻醉紀錄e化系統中，若遇網路斷線應如何處理？', optA: 'A. 立即關閉電腦', optB: 'B. 改採紙本備份並於恢復後補登', optC: 'C. 等待系統自動修復不需理會', optD: 'D. 離開工作崗位', correct: 'B', points: 20 },
    { id: 3, text: '下列何者為麻醉中常規監測項目？', optA: 'A. 心電圖與血氧飽和度', optB: 'B. 每日步數統計', optC: 'C. 體重計量', optD: 'D. 視力檢查', correct: 'A', points: 20 },
    { id: 4, text: '麻醉紀錄表單填寫完畢後，由誰進行最終核對與簽章？', optA: 'A. 實習生', optB: 'B. 責任主治醫師與麻醉護理師', optC: 'C. 行政人員', optD: 'D. 病患家屬', correct: 'B', points: 20 },
    { id: 5, text: '單位公用Google帳號用於教育訓練表單之主要好處為何？', optA: 'A. 統一彙整、便於稽核與權限控管', optB: 'B. 可以玩遊戲', optC: 'C. 個人隱私不受保護', optD: 'D. 增加檔案遺失風險', correct: 'A', points: 20 },
  ]);

  const [postTestMode, setPostTestMode] = useState('same');
  const [postTestQuestions, setPostTestQuestions] = useState([...questions]);

  const [courseList, setCourseList] = useState([
    {
      id: 'course-001',
      courseName: '麻醉紀錄e化 NP00護理紀錄操作流程',
      courseDate: '2026-03-30',
      instructor: '張醫師 / 王護理長',
      creatorName: '林小芬',
      creatorId: '4375',
      organizer: '麻醉部護理組',
      status: '進行中',
      preTestTitle: '麻醉紀錄e化 NP00護理紀錄操作流程－前測',
      postTestTitle: '麻醉紀錄e化 NP00護理紀錄操作流程－後測',
      satTitle: '麻醉紀錄e化 NP00護理紀錄操作流程－滿意度',
      folderUrl: 'https://drive.google.com/drive/folders/mock-anesthesia-folder-1',
      createdAt: '2026-03-28 08:30'
    }
  ]);

  const [isCreating, setIsCreating] = useState(false);
  const [createStepIndex, setCreateStepIndex] = useState(0);
  const [createdResult, setCreatedResult] = useState({
    folderName: '2026-03-30_麻醉紀錄e化 NP00護理紀錄操作流程',
    folderUrl: 'https://drive.google.com/drive/folders/mock-anesthesia-folder-id',
    preTest: {
      title: '麻醉紀錄e化 NP00護理紀錄操作流程－前測',
      formId: 'form-pre-12345',
      formUrl: 'https://forms.gle/mockPreTestUrl',
      editUrl: 'https://docs.google.com/forms/d/mockPreTestUrl/edit',
      sheetUrl: 'https://docs.google.com/spreadsheets/d/mockPreSheet'
    },
    postTest: {
      title: '麻醉紀錄e化 NP00護理紀錄操作流程－後測',
      formId: 'form-post-67890',
      formUrl: 'https://forms.gle/mockPostTestUrl',
      editUrl: 'https://docs.google.com/forms/d/mockPostTestUrl/edit',
      sheetUrl: 'https://docs.google.com/spreadsheets/d/mockPostSheet'
    },
    satisfaction: {
      title: '麻醉紀錄e化 NP00護理紀錄操作流程－滿意度',
      formId: 'form-sat-11223',
      formUrl: 'https://forms.gle/mockSatUrl',
      editUrl: 'https://docs.google.com/forms/d/mockSatUrl/edit',
      sheetUrl: 'https://docs.google.com/spreadsheets/d/mockSatSheet'
    },
    timestamp: '2026/3/30 上午 08:30:00'
  });
  const [isDirty, setIsDirty] = useState(false);

  const navigateTo = (route) => {
    setCurrentRoute(route);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (postTestMode === 'same') {
      setPostTestQuestions(JSON.parse(JSON.stringify(questions)));
    } else if (postTestMode === 'random') {
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setPostTestQuestions(JSON.parse(JSON.stringify(shuffled)));
    } else if (postTestMode === 'manual' && postTestQuestions.length === 0) {
      setPostTestQuestions(JSON.parse(JSON.stringify(questions)));
    }
  }, [questions, postTestMode]);

  return (
    <div className="min-h-screen bg-[#F5FAF2] text-[#3B5942] font-sans flex flex-col selection:bg-[#9BB28F]/30">
      <header className="bg-white border-b border-[#9BB28F]/40 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div 
              onClick={() => navigateTo('/')}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#3B5942] text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:bg-[#3B5942]/90 transition">
                💉
              </div>
              <div>
                <h1 className="font-bold text-base sm:text-lg text-[#3B5942] tracking-wide">麻醉科工作平台</h1>
                <p className="text-xs text-[#8FBCAC]">Anesthesia Department AI Work Platform</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 p-8 text-center">
        <h2 className="text-2xl font-bold">麻醉科工作平台已就緒</h2>
        <p className="text-[#8FBCAC] mt-2">請將此檔案交給 Claude，即可一鍵幫您生成專案資料夾與檔案！</p>
      </main>
    </div>
  );
}
