import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  AudioLines,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Flame,
  HelpCircle,
  Headphones,
  Home,
  Layers,
  Languages,
  Menu,
  MessageCircle,
  Mic2,
  Moon,
  NotebookPen,
  PenLine,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Sun,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { buildVocabulary, hskLevels, isVocabularyInLevel, skills, vocabulary as starterVocabulary } from './learningData';
import { createQuestions, getLevelProgress, grammarForLevel, lessonCountForLevel } from './curriculum';
import { conversationSentenceCount, conversationTopics } from './conversationData';
import api from './services/api';
import { useAuthStore } from './stores/auth.store';

const navigation = [
  { id: 'home', label: 'Tổng quan', icon: Home },
  { id: 'vocabulary', label: 'Từ vựng', icon: Languages },
  { id: 'grammar', label: 'Ngữ pháp', icon: FileText },
  { id: 'notes', label: 'Sổ từ cần ôn', icon: NotebookPen },
  { id: 'practice', label: 'Luyện 4 kỹ năng', icon: AudioLines },
  { id: 'sentences', label: '1k câu giao tiếp', icon: MessageCircle },
];

function readProgress(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    const today = dateKey(new Date());
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const lastStudyDate = typeof saved.lastStudyDate === 'string' ? saved.lastStudyDate : '';
    return {
      learned: Array.isArray(saved.learned) ? saved.learned : [],
      streak: lastStudyDate === today || lastStudyDate === dateKey(yesterday)
        ? (Number.isFinite(saved.streak) ? saved.streak : 0)
        : 0,
      minutes: saved.minutesDate === today && Number.isFinite(saved.minutes) ? saved.minutes : 0,
      skills: saved.skills && typeof saved.skills === 'object' ? saved.skills : {},
      lessons: saved.lessons && typeof saved.lessons === 'object' ? saved.lessons : {},
      lessonSkills: saved.lessonSkills && typeof saved.lessonSkills === 'object' ? saved.lessonSkills : {},
      completedLessons: saved.completedLessons && typeof saved.completedLessons === 'object' ? saved.completedLessons : {},
      notes: Array.isArray(saved.notes) ? saved.notes : [],
      lastStudyDate,
      minutesDate: today,
    };
  } catch {
    return {
      learned: [], streak: 0, minutes: 0, skills: {}, lessons: {}, lessonSkills: {}, completedLessons: {},
      notes: [], lastStudyDate: '', minutesDate: dateKey(new Date()),
    };
  }
}

function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function getTokenUsername(token) {
  try {
    const encodedPayload = token.split('.')[1];
    const base64 = encodedPayload.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')));
    return typeof payload.sub === 'string' ? payload.sub : 'account';
  } catch {
    return 'account';
  }
}

const learningPagePaths = {
  home: '/',
  vocabulary: '/vocabulary',
  grammar: '/grammar',
  flashcards: '/flashcards',
  notes: '/notes',
  practice: '/practice',
  sentences: '/sentences',
};

function getLearningRoute(pathname) {
  const vocabularyRoute = pathname.match(/^\/vocabulary(?:\/([^/]+))?\/?$/);
  if (vocabularyRoute) {
    return {
      page: 'vocabulary',
      topic: vocabularyRoute[1] ? decodeURIComponent(vocabularyRoute[1]) : '',
    };
  }

  const page = Object.keys(learningPagePaths).find((key) => learningPagePaths[key] === pathname);
  return { page: page || 'home', topic: '' };
}

function shuffleItems(items) {
  const shuffled = [...items];
  for (let cursor = shuffled.length - 1; cursor > 0; cursor -= 1) {
    const randomIndex = Math.floor(Math.random() * (cursor + 1));
    [shuffled[cursor], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[cursor]];
  }
  return shuffled;
}

function getVietnameseMeaning(word) {
  return (word.meaningVi || word.meaning).trim();
}

function createQuizChoices(answerWord, words) {
  const answer = getVietnameseMeaning(answerWord);
  const meanings = new Set([answer]);
  const distractors = [];
  for (const word of shuffleItems(words)) {
    const meaning = getVietnameseMeaning(word);
    if (word.id !== answerWord.id && meaning && !meanings.has(meaning)) {
      meanings.add(meaning);
      distractors.push(meaning);
      if (distractors.length === 3) break;
    }
  }
  return shuffleItems([answer, ...distractors]);
}

function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';
  return <button
    type="button"
    className={`theme-toggle ${className}`.trim()}
    onClick={onToggle}
    aria-label={isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
    title={isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
  >
    {isDark ? <Sun size={16} /> : <Moon size={16} />}
  </button>;
}

function speak(text) {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
  return true;
}

function App() {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();
  const navigate = useNavigate();
  const progressKey = `hanzi-progress:${user?.id || user?.username || (accessToken ? getTokenUsername(accessToken) : 'guest')}`;
  const sessionKey = `${progressKey}:${accessToken || 'local'}`;
  const [page, setPage] = useState(() => getLearningRoute(location.pathname).page);
  const [activeLevel, setActiveLevel] = useState(1);
  const [levelPickerOpen, setLevelPickerOpen] = useState(false);
  const [levelPickerAnchor, setLevelPickerAnchor] = useState('header');
  const [selectedVocabularyTopic, setSelectedVocabularyTopic] = useState(() => getLearningRoute(location.pathname).topic);
  const [selectedConversationTopic, setSelectedConversationTopic] = useState('');
  const [search, setSearch] = useState('');
  const [progress, setProgress] = useState(() => readProgress(progressKey));
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [writing, setWriting] = useState('');
  const [spoken, setSpoken] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [showNoteDeck, setShowNoteDeck] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('hanzi-theme') === 'dark' ? 'dark' : 'light');
  const [vocabulary, setVocabulary] = useState(starterVocabulary);
  const [vocabularyStatus, setVocabularyStatus] = useState('idle');
  const [vocabularyError, setVocabularyError] = useState('');
  const [vocabularyRetry, setVocabularyRetry] = useState(0);
  const [readySessionKey, setReadySessionKey] = useState(accessToken ? null : sessionKey);
  const [syncStatus, setSyncStatus] = useState(accessToken ? 'loading' : 'local');
  const [syncError, setSyncError] = useState('');

  useEffect(() => {
    const route = getLearningRoute(location.pathname);
    setPage(route.page);
    if (route.topic) setSelectedVocabularyTopic(route.topic);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('hanzi-theme', theme);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#111712' : '#f7f8f5');
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    const localProgress = readProgress(progressKey);
    setProgress(localProgress);
    setReadySessionKey(null);
    setSyncError('');
    if (!accessToken) {
      setReadySessionKey(sessionKey);
      setSyncStatus('local');
      return () => { active = false; };
    }

    setSyncStatus('loading');
    api.get('/v1/learning/progress')
      .then((response) => {
        if (!active) return;
        const remoteProgress = response.status === 204 ? null : response.data?.data;
        const nextProgress = remoteProgress ? { ...localProgress, ...remoteProgress } : localProgress;
        localStorage.setItem(progressKey, JSON.stringify(nextProgress));
        setProgress(nextProgress);
        setReadySessionKey(sessionKey);
        setSyncStatus(remoteProgress ? 'saved' : 'saving');
      })
      .catch((error) => {
        if (!active) return;
        setProgress(localProgress);
        setReadySessionKey(sessionKey);
        setSyncStatus('error');
        setSyncError(error.response?.data?.message || error.message || 'Không thể tải tiến độ từ máy chủ.');
      });

    return () => { active = false; };
  }, [progressKey, sessionKey, accessToken]);

  useEffect(() => {
    if (!accessToken || readySessionKey !== sessionKey) return undefined;
    setSyncStatus('saving');
    const timeoutId = window.setTimeout(() => {
      api.put('/v1/learning/progress', progress)
        .then(() => {
          setSyncStatus('saved');
          setSyncError('');
        })
        .catch((error) => {
          setSyncStatus('error');
          setSyncError(error.response?.data?.message || error.message || 'Không thể lưu tiến độ lên máy chủ.');
        });
    }, 450);
    return () => window.clearTimeout(timeoutId);
  }, [progress, accessToken, readySessionKey, sessionKey]);

  useEffect(() => {
    let active = true;
    setVocabularyStatus('loading');
    setVocabularyError('');
    fetch(`${import.meta.env.BASE_URL}data/hsk-3.0-vocabulary.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Không tải được từ vựng HSK 3.0 (${response.status}).`);
        return response.json();
      })
      .then((source) => {
        if (!Array.isArray(source)) throw new Error('Dữ liệu từ vựng HSK 3.0 không đúng định dạng.');
        if (!active) return;
        setVocabulary(buildVocabulary(source));
        setVocabularyStatus('ready');
      })
      .catch((error) => {
        if (!active) return;
        setVocabularyStatus('error');
        setVocabularyError(error.message || 'Không thể tải danh sách từ vựng HSK 3.0.');
      });

    return () => { active = false; };
  }, [vocabularyRetry]);

  useEffect(() => {
    if (!levelPickerOpen) return undefined;
    const closePicker = (event) => {
      if (!event.target.closest('.level-select, .top-level-wrap, .level-picker-menu')) {
        setLevelPickerOpen(false);
      }
    };
    document.addEventListener('pointerdown', closePicker);
    return () => document.removeEventListener('pointerdown', closePicker);
  }, [levelPickerOpen]);

  const level = hskLevels.find((item) => item.level === activeLevel) ?? hskLevels[0];
  const levelTopics = grammarForLevel(activeLevel);
  const vocabularyRoute = getLearningRoute(location.pathname);
  const vocabularyTopics = useMemo(() => {
    const topicCounts = new Map();
    vocabulary.forEach((word) => {
      if (!isVocabularyInLevel(word, activeLevel)) return;
      topicCounts.set(word.topic, (topicCounts.get(word.topic) || 0) + 1);
    });
    return [...topicCounts].map(([name, count]) => ({ name, count }));
  }, [activeLevel, vocabulary]);
  const activeVocabularyTopic = vocabularyTopics.some(({ name }) => name === selectedVocabularyTopic)
    ? selectedVocabularyTopic
    : vocabularyTopics[0]?.name || '';
  const conversationTopicsForLevel = conversationTopics.filter((topic) => topic.level === activeLevel);
  const activeConversationTopic = conversationTopicsForLevel.find(({ id }) => id === selectedConversationTopic)
    || conversationTopicsForLevel[0];

  useEffect(() => {
    if (activeVocabularyTopic !== selectedVocabularyTopic) {
      setSelectedVocabularyTopic(activeVocabularyTopic);
      const currentRoute = getLearningRoute(location.pathname);
      if (currentRoute.page === 'vocabulary' && currentRoute.topic && activeVocabularyTopic) {
        const path = `/vocabulary/${encodeURIComponent(activeVocabularyTopic)}`;
        if (location.pathname !== path) navigate(path, { replace: true });
      }
    }
  }, [activeVocabularyTopic, selectedVocabularyTopic, location.pathname, navigate]);

  const currentQuestions = useMemo(() => selectedLesson
    ? createQuestions(activeLevel, selectedLesson.topicId, selectedLesson.lessonIndex, activeSkill?.id, vocabulary)
    : [], [activeLevel, activeSkill, selectedLesson, vocabulary]);
  const currentQuestion = currentQuestions[questionIndex];
  const filteredVocabulary = useMemo(() => vocabulary.filter((word) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [word.hanzi, word.pinyin, word.meaning, word.topic]
      .some((value) => value.toLowerCase().includes(query));
    return isVocabularyInLevel(word, activeLevel) && matchesSearch;
  }), [activeLevel, search, vocabulary]);

  const saveProgress = (next) => {
    setProgress(next);
    localStorage.setItem(progressKey, JSON.stringify(next));
  };

  const navigateToPage = (nextPage) => {
    setPage(nextPage);
    const path = learningPagePaths[nextPage] || '/';
    if (location.pathname !== path) navigate(path);
  };

  const openFlashcardPractice = (topic = '') => {
    setShowNoteDeck(false);
    setPage('flashcards');
    const query = new URLSearchParams({ mode: 'test' });
    if (topic) query.set('topic', topic);
    navigate(`/flashcards?${query.toString()}`);
  };

  const navigateToVocabularyTopic = (topicName, clearSearch = false) => {
    setSelectedVocabularyTopic(topicName);
    if (clearSearch) setSearch('');
    setPage('vocabulary');
    const path = `/vocabulary/${encodeURIComponent(topicName)}`;
    if (location.pathname !== path) navigate(path);
  };

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  const toggleLevelPicker = (anchor) => {
    setLevelPickerOpen((open) => levelPickerAnchor === anchor ? !open : true);
    setLevelPickerAnchor(anchor);
  };

  const selectLevel = (nextLevel) => {
    setActiveLevel(nextLevel);
    setLevelPickerOpen(false);
    setSelectedLesson(null);
    setQuestionIndex(0);
    setAnswer('');
    setWriting('');
    setSpoken(false);
  };

  const toggleLearned = (wordId) => {
    const learned = progress.learned.includes(wordId)
      ? progress.learned.filter((id) => id !== wordId)
      : [...progress.learned, wordId];
    saveProgress({ ...progress, learned });
  };

  const toggleNote = (wordId) => {
    const existing = progress.notes.find((note) => note.wordId === wordId);
    const notes = existing
      ? progress.notes.filter((note) => note.wordId !== wordId)
      : [...progress.notes, { wordId, text: '' }];
    saveProgress({ ...progress, notes });
  };

  const updateNote = (wordId, text) => {
    const notes = progress.notes.map((note) => note.wordId === wordId ? { ...note, text } : note);
    saveProgress({ ...progress, notes });
  };

  const openSkill = (skill) => {
    setActiveSkill(skill);
    setSelectedLesson(null);
    setQuestionIndex(0);
    setAnswer('');
    setWriting('');
    setSpoken(false);
    setTranscript('');
    navigateToPage('practice');
  };

  const openLesson = (lesson, topicId, lessonIndex) => {
    setSelectedLesson({ ...lesson, topicId, lessonIndex });
    setQuestionIndex(0);
    setAnswer('');
    setWriting('');
    setSpoken(false);
    setTranscript('');
  };

  const nextQuestion = () => {
    setQuestionIndex((current) => current + 1);
    setAnswer('');
    setWriting('');
    setSpoken(false);
    setTranscript('');
  };

  const startSpeaking = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bạn có thể luyện theo mẫu và nghe phát âm.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setTranscript('Không thu được âm thanh. Hãy kiểm tra quyền micro và thử lại.');
    };
    recognition.onresult = (event) => setTranscript(event.results[0][0].transcript);
    recognition.start();
  };

  const finishPractice = () => {
    const skillId = activeSkill?.id;
    const lessonId = selectedLesson ? `${skillId}:${selectedLesson.id}` : null;
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const todayKey = dateKey(today);
    const streak = progress.lastStudyDate === todayKey
      ? progress.streak
      : progress.lastStudyDate === dateKey(yesterday) ? progress.streak + 1 : 1;
    const levelKey = String(activeLevel);
    const completedLessons = lessonId
      ? [...new Set([...(progress.completedLessons[levelKey] || []), lessonId])]
      : progress.completedLessons[levelKey] || [];
    const completedSkills = skillId
      ? [...new Set([...(progress.lessonSkills[levelKey] || []), skillId])]
      : progress.lessonSkills[levelKey] || [];
    const lessonPercent = Math.round(completedLessons.length / lessonCountForLevel(activeLevel) * 100);
    saveProgress({
      ...progress,
      minutes: progress.minutes + 5,
      skills: skillId ? { ...progress.skills, [skillId]: (progress.skills[skillId] || 0) + 1 } : progress.skills,
      lessonSkills: { ...progress.lessonSkills, [levelKey]: completedSkills },
      completedLessons: { ...progress.completedLessons, [levelKey]: completedLessons },
      lessons: { ...progress.lessons, [levelKey]: Math.max(progress.lessons[levelKey] || 0, lessonPercent) },
      streak,
      lastStudyDate: todayKey,
      minutesDate: todayKey,
    });
    setAnswer('');
    setSelectedLesson(null);
    setQuestionIndex(0);
    setSpoken(false);
  };

  if (location.pathname === '/login') {
    if (accessToken) return <Navigate to="/" replace />;
    return <AuthPage theme={theme} onToggleTheme={toggleTheme} onAuthenticated={(username, token) => {
      login({ id: username, username, name: username }, token, null);
      navigate('/', { replace: true });
    }} />;
  }

  return (
    <div className={`app-shell ${sidebarOpen ? '' : 'sidebar-closed'}`}>
      <aside className="sidebar" id="learning-sidebar" aria-label="Điều hướng học tập" aria-hidden={!sidebarOpen}>
        <div className="sidebar-header">
          <button className="brand" onClick={() => navigateToPage('home')} aria-label="Hanzi House, về tổng quan">
            <span className="brand-mark">汉</span>
            <span className="brand-name">hanzi<span>house</span></span>
          </button>
          <button className="icon-button sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Đóng thanh bên" title="Đóng thanh bên">
            <X size={16} />
          </button>
        </div>

        <div className="sidebar-label">KHÔNG GIAN HỌC</div>
        <nav className="main-nav" aria-label="Điều hướng chính">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              className={`nav-item ${page === id ? 'active' : ''}`}
              key={id}
              onClick={() => { navigateToPage(id); setActiveSkill(null); }}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {id === 'notes' && progress.notes.length > 0 && <span className="nav-count">{progress.notes.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-level">
          <div className="sidebar-label">CẤP ĐỘ ĐANG CHỌN</div>
          <button
            className={`level-select ${levelPickerOpen ? 'is-open' : ''}`}
            onClick={() => toggleLevelPicker('sidebar')}
            aria-expanded={levelPickerOpen}
            aria-label={`Chọn cấp độ HSK, hiện tại HSK ${activeLevel}`}
          >
            <span className="level-badge">HSK {activeLevel}</span>
            <span className="level-select-copy"><strong>{level.name}</strong><small>{level.subtitle}</small></span>
            <ChevronDown size={16} />
          </button>
          {levelPickerOpen && levelPickerAnchor === 'sidebar' && <LevelPicker activeLevel={activeLevel} progress={progress} onSelect={selectLevel} />}
          <div className="level-progress-copy"><span>Tiến độ bài học</span><strong>{getLevelProgress(progress, activeLevel)}%</strong></div>
          <div className="progress-track"><span style={{ width: `${getLevelProgress(progress, activeLevel)}%` }} /></div>
        </div>

        <div className="sidebar-bottom">
          <div className="streak-card">
            <div className="streak-icon"><Flame size={18} fill="currentColor" /></div>
            <div>            <strong>{progress.streak ? `${progress.streak} ngày liên tiếp` : 'Bắt đầu chuỗi học tập'}</strong><span>Giữ nhịp học mỗi ngày nhé!</span></div>
          </div>
          <div className="profile">
            <div className="avatar">安</div>
            <div className="profile-copy"><strong>{user?.name || user?.username || 'Khách'}</strong><span>{accessToken ? 'Hành trình tiếng Trung' : 'Lưu trên thiết bị này'}</span></div>
            <button className="icon-button profile-more" aria-label="Thông tin học viên"><HelpCircle size={17} /></button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Không gian học</span><span className="breadcrumb-slash">/</span><strong>{navigation.find((item) => item.id === page)?.label || (page === 'flashcards' ? 'Flashcard' : 'Luyện tập')}</strong></div>
          <div className="topbar-actions">
            {!sidebarOpen && <button className="icon-button sidebar-open" onClick={() => setSidebarOpen(true)} aria-label="Mở thanh bên" aria-controls="learning-sidebar" title="Mở thanh bên"><Menu size={17} /></button>}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <label className="top-search">
              <Search size={16} />
              <input value={search} onChange={(event) => {
                const value = event.target.value;
                const query = value.trim().toLowerCase();
                setSearch(value);
                if (query) {
                  const match = vocabulary.find((word) => isVocabularyInLevel(word, activeLevel)
                    && [word.hanzi, word.pinyin, word.meaning, word.topic].some((text) => text.toLowerCase().includes(query)));
                  if (match) {
                    navigateToVocabularyTopic(match.topic);
                    return;
                  }
                }
                navigateToPage('vocabulary');
              }} placeholder="Tìm từ vựng..." aria-label="Tìm từ vựng" />
              <kbd>/</kbd>
            </label>
            <div className="top-level-wrap">
              <button
                className={`top-level ${levelPickerOpen ? 'is-open' : ''}`}
                onClick={() => toggleLevelPicker('header')}
                aria-expanded={levelPickerOpen}
                aria-label={`Chọn cấp độ HSK, hiện tại HSK ${activeLevel}`}
              >
                <span>HSK {activeLevel}</span><ChevronDown size={14} />
              </button>
              {levelPickerOpen && levelPickerAnchor === 'header' && <LevelPicker activeLevel={activeLevel} progress={progress} onSelect={selectLevel} />}
            </div>
            <span className={`save-status ${syncStatus}`} role="status" title={syncError || (accessToken ? 'Tiến độ đồng bộ theo tài khoản' : 'Tiến độ được lưu trên thiết bị này')}>
              <i />{syncStatus === 'saving' || syncStatus === 'loading' ? 'Đang lưu' : syncStatus === 'error' ? 'Chưa đồng bộ' : accessToken ? 'Đã đồng bộ' : 'Lưu trên thiết bị'}
            </span>
            <button className="auth-button" onClick={() => accessToken ? (logout(), navigate('/', { replace: true })) : navigate('/login')}>{accessToken ? 'Đăng xuất' : 'Đăng nhập'}</button>
            <button className="top-avatar" aria-label="Tài khoản học viên">安</button>
          </div>
        </header>

        {vocabularyStatus === 'loading' && <div className="vocabulary-load-status" role="status">Đang tải danh sách từ vựng HSK 3.0…</div>}
        {vocabularyStatus === 'error' && <div className="vocabulary-load-error" role="alert"><span>{vocabularyError}</span><button className="button-outline" onClick={() => setVocabularyRetry((attempt) => attempt + 1)}>Thử tải lại</button></div>}

        {page === 'home' && (
          <HomePage
            progress={progress}
            level={level}
            activeLevel={activeLevel}
            topics={levelTopics}
            vocabulary={vocabulary}
            onNavigate={navigateToPage}
            onOpenSkill={openSkill}
            onSpeak={speak}
            learnedWords={progress.learned.length}
          />
        )}
        {page === 'vocabulary' && (
          <VocabularyPage
            activeLevel={activeLevel}
            search={search}
            setSearch={setSearch}
            words={filteredVocabulary}
            topics={vocabularyTopics}
            selectedTopic={activeVocabularyTopic}
            onSelectTopic={navigateToVocabularyTopic}
            showTopicList={!vocabularyRoute.topic}
            onBackToTopics={() => navigateToPage('vocabulary')}
            learned={progress.learned}
            notes={progress.notes}
            onToggleLearned={toggleLearned}
            onToggleNote={toggleNote}
            onSpeak={speak}
            onOpenFlashcards={() => { setShowNoteDeck(false); navigateToPage('flashcards'); }}
            onPracticeFlashcards={openFlashcardPractice}
          />
        )}
        {page === 'grammar' && (
          <GrammarPage activeLevel={activeLevel} topics={levelTopics} progress={progress} />
        )}
        {page === 'flashcards' && (
          <FlashcardsPage
            key={`${activeLevel}-${location.search}`}
            activeLevel={activeLevel}
            initialMode={new URLSearchParams(location.search).get('mode') === 'test' ? 'test' : 'learn'}
            initialTopic={new URLSearchParams(location.search).get('topic') || ''}
            vocabularyReady={vocabularyStatus === 'ready'}
            words={vocabulary}
            learned={progress.learned}
            notes={progress.notes}
            showNoteDeck={showNoteDeck}
            setShowNoteDeck={setShowNoteDeck}
            onToggleLearned={toggleLearned}
            onToggleNote={toggleNote}
            onSpeak={speak}
          />
        )}
        {page === 'notes' && (
          <NotesPage
            vocabulary={vocabulary}
            notes={progress.notes}
            onUpdateNote={updateNote}
            onRemoveNote={toggleNote}
            onNavigate={navigateToPage}
            onReview={() => { setShowNoteDeck(true); navigateToPage('flashcards'); }}
          />
        )}
        {page === 'practice' && (
          <PracticePage
            activeSkill={activeSkill}
            onOpenSkill={openSkill}
            onOpenLesson={openLesson}
            onBackToLessons={() => { setSelectedLesson(null); setQuestionIndex(0); }}
            activeLevel={activeLevel}
            level={level}
            topics={levelTopics}
            selectedLesson={selectedLesson}
            currentQuestion={currentQuestion}
            questionIndex={questionIndex}
            onNextQuestion={nextQuestion}
            answer={answer}
            setAnswer={setAnswer}
            writing={writing}
            setWriting={setWriting}
            spoken={spoken}
            setSpoken={setSpoken}
            transcript={transcript}
            listening={listening}
            onSpeak={speak}
            onStartSpeaking={startSpeaking}
            onFinish={finishPractice}
            progress={progress}
          />
        )}
        {page === 'sentences' && (
          <ConversationPage
            activeLevel={activeLevel}
            topics={conversationTopicsForLevel}
            selectedTopic={activeConversationTopic}
            selectedTopicId={selectedConversationTopic}
            onSelectTopic={(topicId) => setSelectedConversationTopic(topicId)}
            onBack={() => setSelectedConversationTopic('')}
            onSpeak={speak}
            totalSentences={conversationSentenceCount}
          />
        )}
      </main>
    </div>
  );
}

function ConversationPage({ activeLevel, topics, selectedTopic, selectedTopicId, onSelectTopic, onBack, onSpeak, totalSentences }) {
  const [query, setQuery] = useState('');
  const visibleTopics = topics.filter(({ title }) => title.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')));
  const showingTopics = !query && selectedTopic && selectedTopic.id === selectedTopicId;

  return (
    <div className="page-wrap subpage">
      <div className="page-intro">
        <div>
          {showingTopics && <button className="vocab-back" onClick={onBack}><ArrowLeft size={14} /> Tất cả chủ đề HSK {activeLevel}</button>}
          <div className="eyebrow"><span className="eyebrow-dot" /> GIAO TIẾP THEO CHỦ ĐỀ · HSK {activeLevel}</div>
          <h1>{showingTopics ? selectedTopic.title : '1.000 câu'}<span>{showingTopics ? '.' : ' giao tiếp thông dụng.'}</span></h1>
          <p>{showingTopics
            ? `10 câu giao tiếp theo chủ đề ${selectedTopic.title}. Chạm biểu tượng loa để nghe trọn câu tiếng Trung.`
            : `Chọn một chủ đề HSK ${activeLevel} để học câu giao tiếp. Mỗi chủ đề có đúng 10 câu, nghe được toàn bộ câu.`}</p>
        </div>
      </div>
      {!showingTopics && (
        <>
          <div className="conversation-summary">
            <strong>{totalSentences.toLocaleString('vi-VN')}</strong><span>câu trong thư viện</span>
            <i />
            <strong>{topics.length}</strong><span>chủ đề HSK {activeLevel}</span>
          </div>
          <label className="vocab-search conversation-search">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm chủ đề..." aria-label="Tìm chủ đề giao tiếp" />
          </label>
          <div className="vocab-topic-catalog">
            {visibleTopics.map((topic, index) => (
              <button className="vocab-topic-link" key={topic.id} onClick={() => onSelectTopic(topic.id)}>
                <span><MessageCircle size={16} /></span>
                <span className="vocab-topic-link-copy"><strong>{topic.title}</strong><small>10 câu · Chủ đề {String(index + 1).padStart(2, '0')}</small></span>
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
          {visibleTopics.length === 0 && <div className="empty-state"><Search size={23} /><strong>Chưa tìm thấy chủ đề phù hợp</strong><span>Thử tìm bằng từ khóa khác.</span></div>}
        </>
      )}
      {showingTopics && <div className="conversation-sentence-list">
        {selectedTopic.sentences.map((sentence, index) => (
          <article className="conversation-sentence" key={sentence.id}>
            <span className="conversation-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="conversation-copy"><strong lang="zh">{sentence.hanzi}</strong><span>{sentence.meaning}</span></div>
            <button type="button" className="word-audio conversation-audio" onClick={() => onSpeak(sentence.hanzi)} aria-label={`Nghe cả câu: ${sentence.hanzi}`} title="Nghe cả câu">
              <Volume2 size={18} />
            </button>
          </article>
        ))}
      </div>}
    </div>
  );
}

function HomePage({ progress, level, activeLevel, topics, vocabulary, onNavigate, onOpenSkill, onSpeak, learnedWords }) {
  const lessonPercent = getLevelProgress(progress, activeLevel);
  const todayLabel = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })
    .format(new Date()).toLocaleUpperCase('vi-VN');
  return (
    <div className="page-wrap">
      <section className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> {todayLabel}</div><h1>Chào buổi sáng, <span>bạn học!</span></h1><p className="welcome-subtitle">Mỗi ngày một chút, tiếng Trung sẽ gần hơn một chút.</p></div>
        <div className="daily-goal"><div className="goal-ring"><span>{Math.min(100, Math.round(progress.minutes / 25 * 100))}<small>%</small></span></div><div><span>MỤC TIÊU HÔM NAY</span><strong>{progress.minutes} <small>/ 25 phút</small></strong><div className="goal-caption">{progress.minutes >= 25 ? 'Hoàn thành mục tiêu hôm nay ✨' : progress.minutes ? 'Bạn đang tiến gần hơn ✨' : 'Bắt đầu với bài học đầu tiên'}</div></div></div>
      </section>

      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-kicker"><span className="hero-kicker-dot" /> HÀNH TRÌNH CỦA BẠN <span className="hero-kicker-line" /> HSK {activeLevel}</div>
          <h2>Mở cánh cửa<br />đến <span>thế giới Trung Hoa.</span></h2>
          <p>{level.description}</p>
          <div className="hero-actions"><button className="button-primary" onClick={() => onOpenSkill(skills[0])}><Play size={15} fill="currentColor" /> Tiếp tục học <ArrowRight size={16} /></button><button className="button-quiet" onClick={() => onNavigate('practice')}>Khám phá bài học <ArrowRight size={16} /></button></div>
          <div className="hero-meta"><span><BookOpen size={15} /> Bài học tiếp theo: <strong>{level.lesson}</strong></span><i /><span><Sparkles size={15} /> 12 phút</span></div>
          <div className="lesson-progress-row"><span>Tiến độ bài học</span><strong>{lessonPercent}%</strong><span className="lesson-progress-track"><i style={{ width: `${lessonPercent}%` }} /></span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-stamp"><span>学</span><small>HỌC</small></div>
          <span className="art-character art-one">学</span><span className="art-character art-two">习</span><span className="art-character art-three">中</span>
          <span className="art-leaf leaf-one">✳</span><span className="art-leaf leaf-two">✳</span>
          <div className="art-caption">慢慢来<br /><small>Chậm mà chắc</small></div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="section-block skill-section">
        <div className="section-heading"><div><div className="eyebrow muted-eyebrow">HỌC TOÀN DIỆN</div><h2>Bốn kỹ năng, một hành trình</h2></div><button className="text-link" onClick={() => onNavigate('practice')}>Khám phá tất cả <ArrowRight size={15} /></button></div>
        <div className="skill-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return <button className={`skill-card ${skill.color}`} key={skill.id} onClick={() => onOpenSkill(skill)}>
              <span className="skill-icon"><Icon size={19} strokeWidth={1.8} /></span><span className="skill-arrow"><ArrowRight size={16} /></span>
              <span className="skill-title">{skill.label}</span><span className="skill-description">{skill.description}</span>
              <span className="skill-progress"><span className="skill-progress-track"><i style={{ width: `${Math.min(100, (progress.skills?.[skill.id] || 0) * 12)}%` }} /></span><span>{progress.skills?.[skill.id] ? `${progress.skills[skill.id]} bài` : 'Bắt đầu'}</span></span>
            </button>;
          })}
        </div>
      </section>

      <div className="lower-grid">
        <section className="section-block grammar-preview">
          <div className="section-heading"><div><div className="eyebrow muted-eyebrow">CẤU TRÚC HSK {activeLevel}</div><h2>Ngữ pháp trọng tâm</h2></div><button className="text-link" onClick={() => onNavigate('grammar')}>Xem tất cả <ArrowRight size={15} /></button></div>
          {topics.slice(0, 2).map((item) => <article className="grammar-preview-item" key={item.id}><strong>{item.grammar.title}</strong><code>{item.grammar.pattern}</code><span>{item.grammar.example}</span><small>{item.grammar.exampleMeaning}</small></article>)}
        </section>

        <section className="section-block vocab-preview">
          <div className="section-heading"><div><div className="eyebrow muted-eyebrow">ÔN TẬP THÔNG MINH</div><h2>Từ hôm nay</h2></div><button className="text-link" onClick={() => onNavigate('vocabulary')}>Từ điển <ArrowRight size={15} /></button></div>
          {vocabulary.filter((word) => isVocabularyInLevel(word, activeLevel)).slice(0, 3).map((word) => (
            <div className="mini-word" key={word.id}><span className="mini-hanzi">{word.hanzi}</span><span className="mini-word-copy"><strong>{word.meaning}</strong><small>{word.pinyin}</small></span><button className="icon-button" onClick={() => onSpeak(word.hanzi)} aria-label={`Nghe ${word.hanzi}`}><Volume2 size={16} /></button></div>
          ))}
          <div className="vocab-footer"><Bookmark size={14} /> <span>{learnedWords} từ đã ghi nhớ</span><span className="vocab-footer-dot">·</span><span>{progress.minutes} phút học hôm nay</span></div>
        </section>
      </div>
    </div>
  );
}

function LevelPicker({ activeLevel, progress, onSelect }) {
  return (
    <div className="level-picker-menu" role="listbox" aria-label="Tiến độ từng cấp độ HSK">
      <div className="level-picker-heading"><strong>Chọn cấp độ học</strong><small>Tiến độ được lưu riêng cho từng HSK</small></div>
      <div className="level-picker-list">{hskLevels.map((item) => {
        const percent = getLevelProgress(progress, item.level);
        return <button
          key={item.level}
          className={`level-picker-option ${activeLevel === item.level ? 'selected' : ''}`}
          onClick={() => onSelect(item.level)}
          role="option"
          aria-selected={activeLevel === item.level}
        >
          <span className="level-picker-badge">{item.level}</span>
          <span className="level-picker-copy"><strong>HSK {item.level} · {item.name}</strong><small>{item.subtitle}</small><i><b style={{ width: `${percent}%` }} /></i></span>
          <span className="level-picker-percent">{percent}%</span>
        </button>;
      })}</div>
    </div>
  );
}

function GrammarPage({ activeLevel, topics, progress }) {
  return (
    <div className="page-wrap subpage">
      <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> NGỮ PHÁP THEO CHỦ ĐỀ</div><h1>Cấu trúc <span>HSK {activeLevel}.</span></h1><p>Học mẫu câu cốt lõi, xem ví dụ và vận dụng ngay trong bài luyện của từng chủ đề.</p></div>
      <div className="grammar-level-summary"><span>HSK {activeLevel}</span><strong>{getLevelProgress(progress, activeLevel)}% tiến độ cấp độ</strong><div className="progress-track"><span style={{ width: `${getLevelProgress(progress, activeLevel)}%` }} /></div></div>
      <div className="grammar-grid">{topics.map((item, index) => <article className="grammar-card" key={item.id} style={{ animationDelay: `${index * 35}ms` }}>
        <span className="grammar-card-index">{String(index + 1).padStart(2, '0')} · {item.title}</span><h2>{item.grammar.title}</h2><code>{item.grammar.pattern}</code><p>{item.grammar.explanation}</p><div className="grammar-example"><span>{item.grammar.example}</span><small>{item.grammar.exampleMeaning}</small></div>
      </article>)}</div>
    </div>
  );
}

function VocabularyPage({ activeLevel, search, setSearch, words, topics, selectedTopic, onSelectTopic, showTopicList, onBackToTopics, learned, notes, onToggleLearned, onToggleNote, onSpeak, onOpenFlashcards, onPracticeFlashcards }) {
  const [topicPages, setTopicPages] = useState({});
  const [wordFilter, setWordFilter] = useState('all');
  const [showFilteredWords, setShowFilteredWords] = useState(false);
  const pageSize = 12;
  const topicWords = words.filter((word) => word.topic === selectedTopic);
  const scopeWords = showTopicList ? words : topicWords;
  const learnedCount = scopeWords.filter((word) => learned.includes(word.id)).length;
  const reviewCount = scopeWords.filter((word) => notes.some((note) => note.wordId === word.id)).length;
  const visibleWords = scopeWords.filter((word) => {
    if (wordFilter === 'learned') return learned.includes(word.id);
    if (wordFilter === 'review') return notes.some((note) => note.wordId === word.id);
    return true;
  });
  const topicGroups = useMemo(() => {
    const groups = new Map();
    visibleWords.forEach((word) => {
      if (!groups.has(word.topic)) groups.set(word.topic, []);
      groups.get(word.topic).push(word);
    });
    return [...groups.entries()];
  }, [visibleWords]);
  const visibleTopics = useMemo(() => {
    const resultCounts = new Map();
    words.forEach((word) => resultCounts.set(word.topic, (resultCounts.get(word.topic) || 0) + 1));
    return topics.map(({ name, count }) => ({
      name,
      count: search ? resultCounts.get(name) || 0 : count,
    })).filter(({ count }) => count > 0);
  }, [search, topics, words]);

  useEffect(() => setTopicPages({}), [activeLevel, selectedTopic, search, wordFilter]);
  useEffect(() => {
    setShowFilteredWords(false);
    setWordFilter('all');
  }, [showTopicList, selectedTopic]);

  const selectWordFilter = (filter) => {
    setWordFilter(filter);
    if (showTopicList) setShowFilteredWords(true);
  };

  return (
    <div className="page-wrap subpage">
      <div className="page-intro page-intro-actions"><div>{!showTopicList && <button className="vocab-back" onClick={onBackToTopics}><ArrowLeft size={14} /> Tất cả chủ đề HSK {activeLevel}</button>}<div className="eyebrow"><span className="eyebrow-dot" /> TỪ ĐIỂN CỦA BẠN · HSK {activeLevel}</div><h1>{showTopicList ? 'Từ vựng,' : selectedTopic}<span>{showTopicList ? ' theo chủ đề.' : '.'}</span></h1><p>{showTopicList ? `Chọn một chủ đề để học từ vựng HSK ${activeLevel}.` : `Đang học chủ đề ${selectedTopic} · Tìm kiếm theo chữ Hán, pinyin hoặc nghĩa.`}</p></div><div className="vocab-flashcard-actions"><button className="button-primary" onClick={() => onPracticeFlashcards(showTopicList ? '' : selectedTopic)}><CheckCircle2 size={16} /> Luyện tập ngay <ArrowRight size={15} /></button><button className="button-outline" onClick={onOpenFlashcards}><Layers size={16} /> Học bằng flashcard</button></div></div>
      <div className="vocab-stats">
        <button type="button" className={`vocab-stat-card ${wordFilter === 'all' ? 'active' : ''}`} onClick={() => selectWordFilter('all')} aria-pressed={wordFilter === 'all'}>
          <span className="stat-icon peach"><Languages size={18} /></span><span className="vocab-stat-copy"><strong>{scopeWords.length}</strong><small>{showTopicList ? 'Từ trong kết quả' : 'Từ trong chủ đề'}</small></span>
        </button>
        <button type="button" className={`vocab-stat-card ${wordFilter === 'learned' ? 'active' : ''}`} onClick={() => selectWordFilter('learned')} aria-pressed={wordFilter === 'learned'}>
          <span className="stat-icon mint"><CheckCircle2 size={18} /></span><span className="vocab-stat-copy"><strong>{learnedCount}</strong><small>Từ đã ghi nhớ</small></span>
        </button>
        <button type="button" className={`vocab-stat-card ${wordFilter === 'review' ? 'active' : ''}`} onClick={() => selectWordFilter('review')} aria-pressed={wordFilter === 'review'}>
          <span className="stat-icon lavender"><NotebookPen size={18} /></span><span className="vocab-stat-copy"><strong>{reviewCount}</strong><small>Từ cần ôn lại</small></span>
        </button>
      </div>
      <div className="vocab-toolbar"><div className="vocab-filters"><label className="vocab-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={showTopicList ? 'Tìm chủ đề hoặc từ...' : 'Tìm trong chủ đề...'} /><kbd>/</kbd></label></div></div>
      {showTopicList && !showFilteredWords ? visibleTopics.length ? <div className="vocab-topic-catalog">
        {visibleTopics.map(({ name, count }) => <button className="vocab-topic-link" key={name} onClick={() => onSelectTopic(name, true)}>
          <span><Languages size={16} /></span>
          <span className="vocab-topic-link-copy"><strong>{name}</strong><small>{count.toLocaleString('vi-VN')} từ</small></span>
          <ArrowRight size={15} />
        </button>)}
      </div> : <div className="empty-state"><Search size={23} /><strong>Chưa tìm thấy chủ đề phù hợp</strong><span>Thử từ khóa khác để tìm từ trong HSK {activeLevel}.</span><button className="button-outline" onClick={() => setSearch('')}>Xóa tìm kiếm</button></div> : topicGroups.length ? <>
        {showTopicList && showFilteredWords && <button className="vocab-back" onClick={() => { setShowFilteredWords(false); setWordFilter('all'); }}><ArrowLeft size={14} /> Danh sách chủ đề HSK {activeLevel}</button>}
        {topicGroups.map(([topicName, groupWords]) => {
          const pageCount = Math.ceil(groupWords.length / pageSize);
          const currentPage = Math.min(topicPages[topicName] || 1, pageCount);
          const pageWords = groupWords.slice((currentPage - 1) * pageSize, currentPage * pageSize);
          return <section className="vocab-topic-results" key={topicName}>
            <div className="vocab-topic-heading"><h2>{topicName}</h2><span>{groupWords.length.toLocaleString('vi-VN')} từ</span></div>
            <div className="word-grid">{pageWords.map((word) => {
              const isLearned = learned.includes(word.id);
              const isNoted = notes.some((note) => note.wordId === word.id);
              return <article className={`word-card ${isLearned ? 'is-learned' : ''}`} key={word.id}>
                <div className="word-card-top"><div className="word-actions"><button className={`word-note ${isNoted ? 'checked' : ''}`} onClick={() => onToggleNote(word.id)} aria-label={isNoted ? 'Xóa khỏi sổ từ cần ôn' : 'Ghi chú từ chưa nhớ'} title={isNoted ? 'Đã thêm vào sổ từ cần ôn' : 'Thêm vào sổ từ cần ôn'}><NotebookPen size={14} /></button><button className={`word-learned ${isLearned ? 'checked' : ''}`} onClick={() => onToggleLearned(word.id)} aria-label={isLearned ? 'Đánh dấu cần ôn lại' : 'Đánh dấu đã thuộc'}>{isLearned ? <Check size={15} /> : <Bookmark size={15} />}</button></div></div>
                <div className="word-main"><span className="word-hanzi">{word.hanzi}</span><button className="word-audio" onClick={() => onSpeak(word.hanzi)} aria-label={`Nghe phát âm ${word.hanzi}`}><Volume2 size={17} /></button></div>
                <div className="word-pinyin">{word.pinyin}</div><div className="word-meaning">{word.meaning}{word.meaningLanguage === 'en' && <small className="meaning-language">EN</small>}</div>
                {word.example && <div className="word-example"><span>{word.example}</span><small>{word.exampleMeaning}</small></div>}
              </article>;
            })}</div>
            {pageCount > 1 && <nav className="vocab-pagination" aria-label={`Phân trang chủ đề ${topicName}`}>
              <button className="button-outline" onClick={() => setTopicPages((pages) => ({ ...pages, [topicName]: currentPage - 1 }))} disabled={currentPage === 1}>Trước</button>
              <span>Trang {currentPage} / {pageCount} · {groupWords.length.toLocaleString('vi-VN')} từ</span>
              <button className="button-outline" onClick={() => setTopicPages((pages) => ({ ...pages, [topicName]: currentPage + 1 }))} disabled={currentPage === pageCount}>Tiếp</button>
            </nav>}
          </section>;
        })}
      </> : <div className="empty-state"><Search size={23} /><strong>{wordFilter === 'review' ? 'Chưa có từ cần ôn lại' : wordFilter === 'learned' ? 'Chưa có từ đã ghi nhớ' : 'Chưa tìm thấy từ phù hợp'}</strong><span>{search ? 'Thử từ khóa khác trong chủ đề này.' : `Chưa có từ vựng phù hợp ở HSK ${activeLevel}.`}</span><button className="button-outline" onClick={() => { setSearch(''); setWordFilter('all'); }}>Xóa bộ lọc</button></div>}
      <div className="content-disclaimer"><Sparkles size={15} /><span>Dữ liệu nguồn HSK 3.0 có 10.898 từ độc nhất sau khi gộp; trong đó 5.562 từ thuộc dải HSK 7–9 dùng chung. Một số mục học liệu biên soạn sẵn được giữ kèm. Nghĩa tiếng Anh được ghi nhãn EN. Nguồn: <a href="https://github.com/bezlant/hsk-3-vocabulary" target="_blank" rel="noreferrer">HSKStory · CC BY-SA 4.0</a> và CC-CEDICT. <a href={`${import.meta.env.BASE_URL}data/ATTRIBUTION.txt`} target="_blank" rel="noreferrer">Ghi nhận nguồn</a> · <a href={`${import.meta.env.BASE_URL}data/HSK-3.0-VOCABULARY-LICENSE.txt`} target="_blank" rel="noreferrer">Giấy phép</a>.</span></div>
    </div>
  );
}

function FlashcardsPage({ activeLevel, initialMode, initialTopic, vocabularyReady, words, learned, notes, showNoteDeck, setShowNoteDeck, onToggleLearned, onToggleNote, onSpeak }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState([]);
  const [mode, setMode] = useState(initialMode);
  const [selectedQuizTopic, setSelectedQuizTopic] = useState(initialTopic);
  const [quizOrder, setQuizOrder] = useState([]);
  const [quizOptions, setQuizOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerCorrect, setAnswerCorrect] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [wrongIds, setWrongIds] = useState([]);
  const [retryWordIds, setRetryWordIds] = useState(null);
  const notedIds = useMemo(() => new Set(notes.map((note) => note.wordId)), [notes]);
  const levelDeck = useMemo(() => words.filter((word) => isVocabularyInLevel(word, activeLevel)), [activeLevel, words]);
  const noteDeck = useMemo(() => words.filter((word) => notedIds.has(word.id)), [notedIds, words]);
  const baseDeck = showNoteDeck ? noteDeck : levelDeck;
  const quizTopics = useMemo(() => {
    const groups = new Map();
    levelDeck.forEach((word) => {
      if (!groups.has(word.topic)) groups.set(word.topic, 0);
      groups.set(word.topic, groups.get(word.topic) + 1);
    });
    return [...groups].map(([name, count]) => ({ name, count }));
  }, [levelDeck]);
  const testBaseDeck = useMemo(() => {
    if (showNoteDeck) return noteDeck;
    return selectedQuizTopic ? levelDeck.filter((word) => word.topic === selectedQuizTopic) : [];
  }, [levelDeck, noteDeck, selectedQuizTopic, showNoteDeck]);
  const isValidLearningOrder = shuffledOrder.length === baseDeck.length
    && shuffledOrder.every((id) => baseDeck.some((word) => word.id === id));
  const learningDeck = isValidLearningOrder ? shuffledOrder.map((id) => baseDeck.find((word) => word.id === id)) : baseDeck;
  const expectedQuizSize = retryWordIds ? retryWordIds.length : Math.min(20, testBaseDeck.length);
  const isValidQuizOrder = quizOrder.length === expectedQuizSize
    && quizOrder.every((id) => testBaseDeck.some((word) => word.id === id));
  const testDeck = isValidQuizOrder
    ? quizOrder.map((id) => testBaseDeck.find((word) => word.id === id))
    : testBaseDeck.slice(0, 20);
  const deck = mode === 'test' ? testDeck : learningDeck;
  const current = deck[index];
  const currentId = current?.id;
  const currentHanzi = current?.hanzi;
  const currentMeaning = current ? getVietnameseMeaning(current) : '';
  useEffect(() => {
    if (deck.length && index >= deck.length) setIndex(deck.length - 1);
  }, [deck.length, index]);
  useEffect(() => {
    if (currentHanzi) onSpeak(currentHanzi);
  }, [currentHanzi, currentId, onSpeak]);
  useEffect(() => {
    if (mode !== 'test' || !current) {
      setQuizOptions([]);
      return;
    }
    const choicePool = testBaseDeck.length >= 4
      ? testBaseDeck
      : levelDeck.filter((word) => word.topic === current.topic);
    setQuizOptions(createQuizChoices(current, choicePool));
    setSelectedAnswer(null);
    setAnswerCorrect(null);
  }, [currentId, levelDeck, mode, testBaseDeck]);
  useEffect(() => {
    if (mode === 'test' && testBaseDeck.length && !isValidQuizOrder) {
      setQuizOrder(shuffleItems(testBaseDeck.map((word) => word.id)).slice(0, 20));
      setIndex(0);
      setQuizScore(0);
      setQuizComplete(false);
      setWrongIds([]);
    }
  }, [isValidQuizOrder, mode, testBaseDeck]);
  const moveCard = (direction) => {
    if (!deck.length) return;
    setIndex((currentIndex) => (currentIndex + direction + deck.length) % deck.length);
    setFlipped(false);
  };
  const beginTest = (ids, retryIds = null) => {
    setQuizOrder(shuffleItems(ids).slice(0, 20));
    setRetryWordIds(retryIds);
    setWrongIds([]);
    setQuizScore(0);
    setIndex(0);
    setFlipped(false);
    setQuizComplete(false);
    setSelectedAnswer(null);
    setAnswerCorrect(null);
    setMode('test');
  };
  const startLearning = () => {
    setMode('learn');
    setIndex(0);
    setFlipped(false);
    setQuizComplete(false);
    setRetryWordIds(null);
    setSelectedAnswer(null);
    setAnswerCorrect(null);
  };
  const startTest = (topic = selectedQuizTopic) => {
    if (showNoteDeck) {
      beginTest(shuffleItems(noteDeck.map((word) => word.id)).slice(0, 20));
      return;
    }
    if (!topic) {
      beginTest([]);
      return;
    }
    const topicWords = levelDeck.filter((word) => word.topic === topic);
    if (!topicWords.length) {
      setSelectedQuizTopic('');
      beginTest([]);
      return;
    }
    setSelectedQuizTopic(topic);
    beginTest(shuffleItems(topicWords.map((word) => word.id)).slice(0, 20));
  };
  const startWrongWordsTest = () => {
    const ids = wrongIds.filter((id) => testBaseDeck.some((word) => word.id === id));
    if (!ids.length) return;
    beginTest(ids, ids);
  };
  const selectAnotherTopic = () => {
    setSelectedQuizTopic('');
    beginTest([]);
  };
  const toggleReviewDeck = () => {
    setShowNoteDeck((showingNotes) => !showingNotes);
    setMode('learn');
    setIndex(0);
    setFlipped(false);
    setShuffledOrder([]);
    setQuizOrder([]);
    setQuizScore(0);
    setQuizComplete(false);
    setWrongIds([]);
    setRetryWordIds(null);
  };
  const answerQuestion = (meaning) => {
    if (selectedAnswer !== null || !current) return;
    const isCorrect = meaning === currentMeaning;
    setSelectedAnswer(meaning);
    setAnswerCorrect(isCorrect);
    if (isCorrect) setQuizScore((score) => score + 1);
    else setWrongIds((ids) => [...ids, current.id]);
  };
  const nextQuestion = () => {
    if (selectedAnswer === null) return;
    if (index === deck.length - 1) {
      setQuizComplete(true);
      return;
    }
    setIndex((currentIndex) => currentIndex + 1);
    setFlipped(false);
  };
  const markKnown = () => {
    if (!current) return;
    if (!learned.includes(current.id)) onToggleLearned(current.id);
    if (notedIds.has(current.id)) onToggleNote(current.id);
    moveCard(1);
  };
  const markForReview = () => {
    if (!current) return;
    onToggleNote(current.id);
    moveCard(1);
  };

  return (
    <div className="page-wrap subpage flashcards-page">
      <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> GHI NHỚ CHỦ ĐỘNG</div><h1>{mode === 'test' ? 'Kiểm tra' : 'Một mặt chữ,'} <span>{mode === 'test' ? 'và chấm điểm.' : 'một lần nhớ.'}</span></h1><p>{mode === 'test' ? 'Chọn một chủ đề gồm 10–20 từ để kiểm tra, sau đó luyện lại riêng những từ trả lời sai.' : 'Lật thẻ để xem pinyin và nghĩa. Đánh dấu từ đã nhớ hoặc thêm từ khó vào sổ ôn tập.'}</p></div>
      <div className="flashcard-toolbar">
        <div className="flashcard-mode-switch" role="tablist" aria-label="Chế độ flashcard">
          <button type="button" className={mode === 'learn' ? 'active' : ''} onClick={startLearning} role="tab" aria-selected={mode === 'learn'}><Layers size={14} /> Học</button>
          <button type="button" className={mode === 'test' ? 'active' : ''} onClick={() => startTest()} role="tab" aria-selected={mode === 'test'}><CheckCircle2 size={14} /> Kiểm tra</button>
        </div>
        <button className={`review-filter ${showNoteDeck ? 'active' : ''}`} onClick={toggleReviewDeck}><StickyNote size={15} /> Từ cần ôn <span>{notes.length}</span></button>
      </div>
      {mode === 'test' && !quizComplete && !testBaseDeck.length && !showNoteDeck ? <section className="quiz-topic-picker">
        <div className="quiz-topic-heading"><span className="quiz-question-label">HSK {activeLevel}</span><h2>Chọn chủ đề kiểm tra</h2><p>Các chủ đề ít từ đã được gộp với chủ đề liên quan. Mỗi nhóm có 10–20 từ và thứ tự được xáo trộn.</p></div>
        {!vocabularyReady ? <div className="quiz-topic-loading" role="status">Đang tải và sắp xếp từ vựng theo chủ đề...</div> : quizTopics.length ? <div className="quiz-topic-grid">
          {quizTopics.map(({ name, count }) => <button key={name} type="button" className="quiz-topic-card" onClick={() => startTest(name)}>
            <strong>{name}</strong><span>{count} từ <ArrowRight size={14} /></span>
          </button>)}
        </div> : <div className="quiz-topic-loading">Cấp độ này chưa có chủ đề để kiểm tra.</div>}
      </section> : mode === 'test' && quizComplete ? <section className="quiz-result">
        <span className="quiz-result-icon"><CheckCircle2 size={25} /></span>
        <div className="eyebrow">{retryWordIds ? 'LUYỆN LẠI TỪ SAI' : 'HOÀN THÀNH KIỂM TRA'}</div>
        <h2>{quizScore === deck.length ? 'Xuất sắc!' : 'Kết quả của bạn'}</h2>
        <strong className="quiz-result-score">{quizScore} <span>/ {deck.length}</span></strong>
        <p>Trả lời đúng {quizScore} trên {deck.length} câu · {Math.round((quizScore / deck.length) * 100)} điểm{!showNoteDeck && ` · ${selectedQuizTopic}`}</p>
        {wrongIds.length === 0 && <p>Bạn đã trả lời đúng toàn bộ, không có từ sai cần luyện lại.</p>}
        <div className="quiz-result-actions">
          <button className="button-outline" onClick={startLearning}>Quay lại học</button>
          {wrongIds.length > 0 && <button className="button-primary" onClick={startWrongWordsTest}><RotateCcw size={15} /> Luyện lại {wrongIds.length} từ sai</button>}
          <button className="button-outline" onClick={() => startTest()}><RotateCcw size={15} /> Làm lại bài kiểm tra</button>
          {!showNoteDeck && <button className="button-outline" onClick={selectAnotherTopic}>Chọn chủ đề khác</button>}
        </div>
      </section> : current && mode === 'test' ? <>
        <div className="flashcard-status"><span>{retryWordIds ? 'LUYỆN LẠI TỪ SAI' : showNoteDeck ? 'KIỂM TRA · SỔ TỪ CẦN ÔN' : `KIỂM TRA · ${selectedQuizTopic}`}</span><strong>Điểm {quizScore} <i>·</i> {index + 1} / {deck.length}</strong></div>
        <section className="quiz-question">
          <span className="quiz-question-label">CHỌN NGHĨA ĐÚNG</span>
          <strong>{current.hanzi}</strong>
          <span>{current.pinyin}</span>
          <button className="quiz-audio" onClick={() => onSpeak(current.hanzi)} aria-label={`Nghe phát âm ${current.hanzi}`}><Volume2 size={17} /> Nghe</button>
        </section>
        <div className="quiz-options">
          {quizOptions.map((option, optionIndex) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === currentMeaning;
            const resultClass = selectedAnswer === null ? '' : isCorrectOption ? 'correct' : isSelected ? 'incorrect' : '';
            return <button key={`${current.id}-${option}`} className={`quiz-option ${resultClass}`} onClick={() => answerQuestion(option)} disabled={selectedAnswer !== null}>
              <span>{String.fromCharCode(65 + optionIndex)}</span><strong>{option}</strong>
              {selectedAnswer !== null && isCorrectOption && <CheckCircle2 size={17} />}
              {selectedAnswer !== null && isSelected && !isCorrectOption && <X size={17} />}
            </button>;
          })}
        </div>
        {selectedAnswer !== null && <div className={`quiz-feedback ${answerCorrect ? 'correct' : 'incorrect'}`} role="status">{answerCorrect ? <><CheckCircle2 size={16} /> Chính xác!</> : <><X size={16} /> Chưa đúng. Đáp án: {currentMeaning}</>}</div>}
        <div className="quiz-actions"><span>Điểm hiện tại: <strong>{quizScore}</strong></span><button className="button-primary" onClick={nextQuestion} disabled={selectedAnswer === null}>{index === deck.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={15} /></button></div>
      </> : current ? <>
        <div className="flashcard-status"><span>{showNoteDeck ? 'SỔ TỪ CẦN ÔN' : `BỘ THẺ HSK ${activeLevel}`}</span><strong>{index + 1} <i>/</i> {deck.length}</strong></div>
        <div className="flashcard-stage">
          <button className={`flashcard ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Lật về mặt chữ Hán' : 'Lật thẻ để xem nghĩa'}>
            <span className="flashcard-inner">
              <span className="flashcard-face flashcard-front">
                <span className="flashcard-hanzi">{current.hanzi}</span>
                <span className="flashcard-topic">{current.topic}</span>
              </span>
              <span className="flashcard-face flashcard-back">
                <span className="flashcard-topline"><span>PHIÊN ÂM · Ý NGHĨA</span><span>HSK {current.level}</span></span>
                <span className="flashcard-pinyin">{current.pinyin}</span>
                <span className="flashcard-meaning">{current.meaning}{current.meaningLanguage === 'en' && <small className="meaning-language">EN</small>}</span>
                {current.example && <span className="flashcard-example">{current.example}<small>{current.exampleMeaning}</small></span>}
              </span>
            </span>
          </button>
          <button className="flashcard-audio" onClick={() => onSpeak(current.hanzi)} aria-label={`Nghe phát âm ${current.hanzi}`} title="Nghe phát âm">
            <Volume2 size={18} />
          </button>
        </div>
        <div className="flashcard-controls">
          <button className="button-outline" onClick={() => moveCard(-1)} aria-label="Thẻ trước"><ArrowRight size={16} className="previous-arrow" /> Trước</button>
          <button className={`button-outline ${notedIds.has(current.id) ? 'noted-action' : ''}`} onClick={markForReview}><NotebookPen size={15} />{notedIds.has(current.id) ? 'Bỏ ghi chú' : 'Chưa nhớ'}</button>
          <button className="button-primary" onClick={markKnown}><Check size={16} /> Đã nhớ</button>
          <button className="button-outline" onClick={() => moveCard(1)} aria-label="Thẻ tiếp theo">Tiếp <ArrowRight size={16} /></button>
        </div>
        <div className="flashcard-summary"><span><CheckCircle2 size={15} /> {learned.filter((id) => deck.some((word) => word.id === id)).length} / {deck.length} từ đã nhớ</span><button className="text-link" onClick={() => { setShuffledOrder(shuffleItems(baseDeck.map((word) => word.id))); setIndex(0); setFlipped(false); }}><Layers size={14} /> Xáo trộn thẻ</button></div>
      </> : <div className="empty-state flashcard-empty"><Layers size={24} /><strong>{showNoteDeck ? 'Sổ ôn tập đang trống' : `HSK ${activeLevel} chưa có thẻ`}</strong><span>{showNoteDeck ? 'Thêm từ vựng khó vào sổ để ôn lại tại đây.' : 'Chọn một cấp độ khác hoặc thêm từ cần ôn.'}</span><button className="button-outline" onClick={toggleReviewDeck}>{showNoteDeck ? 'Xem tất cả flashcard' : 'Xem từ cần ôn'}</button></div>}
    </div>
  );
}

function NotesPage({ vocabulary, notes, onUpdateNote, onRemoveNote, onNavigate, onReview }) {
  const notedWords = notes.map((note) => ({
    note,
    word: vocabulary.find((word) => word.id === note.wordId),
  })).filter((item) => item.word);

  return (
    <div className="page-wrap subpage">
      <div className="page-intro page-intro-actions"><div><div className="eyebrow"><span className="eyebrow-dot" /> SỔ TAY CÁ NHÂN</div><h1>Từ khó hôm nay, <span>từ nhớ ngày mai.</span></h1><p>Gom từ chưa nhớ vào một chỗ, ghi chú mẹo riêng và xóa khi đã ôn xong.</p></div>{notedWords.length > 0 && <button className="button-primary" onClick={onReview}><Layers size={16} /> Ôn bằng flashcard <ArrowRight size={15} /></button>}</div>
      <div className="notes-summary"><NotebookPen size={17} /><span><strong>{notedWords.length}</strong> từ đang chờ bạn ôn lại</span></div>
      {notedWords.length ? <div className="notes-list">{notedWords.map(({ note, word }) => (
        <article className="note-card" key={word.id}>
          <div className="note-word"><span className="note-hanzi">{word.hanzi}</span><div><strong>{word.meaning}</strong><small>{word.pinyin} · HSK {word.level} · {word.topic}</small></div><button className="icon-button note-audio" onClick={() => speak(word.hanzi)} aria-label={`Nghe ${word.hanzi}`}><Volume2 size={16} /></button></div>
          <label className="note-field"><span>GHI CHÚ CỦA BẠN</span><textarea value={note.text} onChange={(event) => onUpdateNote(word.id, event.target.value)} placeholder="Viết mẹo ghi nhớ, ví dụ hoặc điều bạn hay nhầm..." rows={2} maxLength={2000} /></label>
          <div className="note-card-footer"><span>{note.text ? 'Đã lưu tự động trên thiết bị này' : 'Chưa có ghi chú cá nhân'}</span><button className="delete-note" onClick={() => onRemoveNote(word.id)}><Trash2 size={14} /> Xóa khỏi sổ</button></div>
        </article>
      ))}</div> : <div className="empty-state notes-empty"><NotebookPen size={24} /><strong>Chưa có từ nào trong sổ</strong><span>Trong Từ vựng, nhấn biểu tượng ghi chú cạnh từ chưa nhớ để thêm vào đây.</span><button className="button-outline" onClick={() => onNavigate('vocabulary')}>Mở từ vựng <ArrowRight size={14} /></button></div>}
      <div className="content-disclaimer"><CheckCircle2 size={15} /> Ghi chú được lưu riêng theo tài khoản đang đăng nhập trên trình duyệt này.</div>
    </div>
  );
}

function PracticePage({
  activeSkill,
  onOpenSkill,
  onOpenLesson,
  onBackToLessons,
  activeLevel,
  level,
  topics,
  selectedLesson,
  currentQuestion,
  questionIndex,
  onNextQuestion,
  answer,
  setAnswer,
  writing,
  setWriting,
  spoken,
  setSpoken,
  transcript,
  listening,
  onSpeak,
  onStartSpeaking,
  onFinish,
  progress,
}) {
  if (!activeSkill) return (
    <div className="page-wrap subpage">
      <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> PHÒNG LUYỆN TẬP</div><h1>Chạm vào <span>tiếng Trung.</span></h1><p>Chọn kỹ năng bạn muốn luyện. Mỗi bài tập ngắn giúp bạn tiến bộ mỗi ngày.</p></div>
      <div className="practice-tiles">{skills.map((skill) => {
        const Icon = skill.icon;
        return <button key={skill.id} className={`practice-tile ${skill.color}`} onClick={() => onOpenSkill(skill)}><span className="practice-icon"><Icon size={21} /></span><span className="practice-label">{skill.label}</span><span className="practice-desc">{skill.description}</span><span className="practice-go">{topics.length} chủ đề · 2 bài/chủ đề <ArrowRight size={15} /></span></button>;
      })}</div>
      <div className="practice-tip"><Sparkles size={17} /><span><strong>Mẹo nhỏ:</strong> Học xen kẽ các kỹ năng giúp bạn ghi nhớ từ mới tốt hơn và sử dụng tiếng Trung tự nhiên hơn.</span></div>
    </div>
  );

  if (!selectedLesson) return (
    <div className="page-wrap subpage">
      <button className="back-link" onClick={() => onOpenSkill(null)}><ArrowRight size={15} className="back-arrow" /> Tất cả kỹ năng</button>
      <div className="page-intro practice-topic-intro"><div className="eyebrow"><span className="eyebrow-dot" /> HSK {activeLevel} · {level.name}</div><h1>Luyện <span>{activeSkill.label.toLowerCase()}.</span></h1><p>Chọn chủ đề và bài học. Mỗi bài có 10 câu luyện tập theo cấp độ đang chọn.</p></div>
      <div className="practice-topic-list">{topics.map((item, topicIndex) => (
        <article className="practice-topic-card" key={item.id} style={{ animationDelay: `${topicIndex * 35}ms` }}>
          <div className="practice-topic-heading"><span className="topic-number">{String(topicIndex + 1).padStart(2, '0')}</span><div><h2>{item.title}</h2><p>{item.grammar.title} · <code>{item.grammar.pattern}</code></p></div></div>
          <div className="topic-lessons">{item.lessons.map((lesson, lessonIndex) => {
            const completed = (progress.completedLessons?.[String(activeLevel)] || []).includes(`${activeSkill.id}:${lesson.id}`);
            return <button key={lesson.id} className={`topic-lesson ${completed ? 'completed' : ''}`} onClick={() => onOpenLesson(lesson, item.id, lessonIndex)}>
              <span className="topic-lesson-icon">{completed ? <Check size={15} /> : <Play size={14} />}</span>
              <span className="topic-lesson-copy"><strong>{lesson.title}</strong><small>{lesson.objective}</small></span>
              <span className="topic-lesson-meta">{completed ? 'Đã hoàn thành' : '10 câu'} <ArrowRight size={14} /></span>
            </button>;
          })}</div>
          <div className="topic-grammar-note"><FileText size={14} /><span><strong>{item.grammar.pattern}</strong> — {item.grammar.explanation}</span></div>
        </article>
      ))}</div>
    </div>
  );

  const isCorrect = activeSkill.id === 'write'
    ? writing.trim().replace(/[。！？，、]/g, '') === currentQuestion.hanzi
    : activeSkill.id === 'speak'
      ? spoken
      : answer === String(currentQuestion.answerIndex);
  const chooseNext = () => {
    if (!isCorrect) {
      if (activeSkill.id === 'speak') {
        setSpoken(true);
        return;
      }
      setAnswer('');
      setWriting('');
      return;
    }
    if (questionIndex === 9) onFinish();
    else onNextQuestion();
  };
  return (
    <div className="page-wrap subpage practice-session">
      <button className="back-link" onClick={onBackToLessons}><ArrowRight size={15} className="back-arrow" /> Chủ đề và bài học</button>
      <div className="session-heading"><div className={`session-icon ${activeSkill.color}`}><activeSkill.icon size={20} /></div><div><div className="eyebrow muted-eyebrow">HSK {activeLevel} · {activeSkill.label.toUpperCase()}</div><h1>{selectedLesson.title}</h1></div><span className="session-step">CÂU {questionIndex + 1} / 10</span></div>
      <div className="question-progress"><span style={{ width: `${(questionIndex / 10) * 100}%` }} /></div>
      <div className="exercise-card">
        <span className="exercise-label">{activeSkill.id === 'listen' ? 'NGHE VÀ CHỌN NGHĨA' : activeSkill.id === 'speak' ? 'LUYỆN PHÁT ÂM' : activeSkill.id === 'read' ? 'ĐỌC HIỂU THEO NGỮ CẢNH' : 'LUYỆN VIẾT CHỮ HÁN'}</span>
        {activeSkill.id === 'listen' && <>
          <h2>Nghe từ vựng và chọn nghĩa phù hợp.</h2><button className="audio-player" onClick={() => onSpeak(currentQuestion.hanzi)}><span className="audio-play"><Play size={17} fill="currentColor" /></span><span><strong>Nghe từ trọng tâm</strong><small>Nhấn để nghe phát âm tiếng Trung</small></span><AudioLines size={23} className="audio-wave" /></button>
          <div className="answer-options">{currentQuestion.choices.map((label, index) => <AnswerOption key={`${currentQuestion.id}-${index}`} value={String(index)} correct={index === currentQuestion.answerIndex} label={label} answer={answer} setAnswer={setAnswer} />)}</div>
        </>}
        {activeSkill.id === 'speak' && <>
          <h2>Đọc thành tiếng và luyện phát âm.</h2><div className="speak-prompt"><span>{currentQuestion.hanzi}</span><small>{currentQuestion.pinyin} · {currentQuestion.meaning}</small><button className="audio-mini" onClick={() => onSpeak(currentQuestion.hanzi)}><Volume2 size={16} /> Nghe mẫu</button></div><button className={`record-button ${listening ? 'recording' : ''}`} onClick={onStartSpeaking}><Mic2 size={20} />{listening ? 'Đang nghe bạn nói…' : 'Luyện nói bằng micro'}</button>{transcript && <div className="transcript-box">{transcript}</div>}<button className={`spoken-confirm ${spoken ? 'confirmed' : ''}`} onClick={() => setSpoken(true)}><CheckCircle2 size={15} />{spoken ? 'Đã đánh dấu câu này đã luyện' : 'Tôi đã luyện nói câu này'}</button>
        </>}
        {activeSkill.id === 'read' && <>
          <h2>{currentQuestion.hasExample ? 'Đọc ví dụ và chọn nghĩa của từ trọng tâm.' : 'Đọc chữ Hán và chọn nghĩa phù hợp.'}</h2><div className="reading-passage"><span className="passage-label">{selectedLesson.title.toUpperCase()}</span><p>{currentQuestion.hasExample ? currentQuestion.example : currentQuestion.hanzi}</p><small>{isCorrect ? currentQuestion.hasExample ? currentQuestion.exampleMeaning : currentQuestion.meaning : currentQuestion.hasExample ? 'Đọc câu và suy ra nghĩa từ trong ngữ cảnh.' : 'Đọc chữ Hán rồi chọn nghĩa phù hợp.'}</small></div><div className="question-prompt">{currentQuestion.hanzi} <span>{currentQuestion.pinyin}</span></div><div className="answer-options">{currentQuestion.choices.map((label, index) => <AnswerOption key={`${currentQuestion.id}-${index}`} value={String(index)} correct={index === currentQuestion.answerIndex} label={label} answer={answer} setAnswer={setAnswer} />)}</div>
        </>}
        {activeSkill.id === 'write' && <>
          <h2>Viết chữ Hán tương ứng với nghĩa của từ.</h2><div className="writing-prompt"><span>{currentQuestion.meaning}</span><small>Gợi ý: {currentQuestion.pinyin}</small></div><input className="writing-input" value={writing} onChange={(event) => setWriting(event.target.value)} placeholder="Nhập chữ Hán..." aria-label="Nhập câu trả lời bằng chữ Hán" /><div className="writing-hint">Dùng bộ gõ tiếng Trung để nhập chữ Hán.</div>
        </>}
        {(answer || writing.trim() || spoken) && <div className={`answer-feedback ${isCorrect ? 'correct' : 'incorrect'}`}>{isCorrect ? <><CheckCircle2 size={17} /> Chính xác! Làm tốt lắm.</> : <><X size={17} /> Chưa đúng, hãy thử lại nhé.</>}</div>}
        <div className="exercise-footer"><span><Sparkles size={15} /> {selectedLesson.objective}</span><button className="button-primary" onClick={chooseNext}>{isCorrect ? questionIndex === 9 ? 'Hoàn thành bài học' : 'Câu tiếp theo' : activeSkill.id === 'speak' ? 'Đánh dấu đã luyện' : 'Thử lại'} <ArrowRight size={15} /></button></div>
      </div>
      <div className="session-note"><CheckCircle2 size={16} /> Câu trả lời đúng mới được tính vào tiến độ bài học.</div>
    </div>
  );
}

function AnswerOption({ value, correct, label, answer, setAnswer }) {
  return <button className={`answer-option ${answer === value ? `selected ${correct ? 'correct' : 'incorrect'}` : ''}`} onClick={() => setAnswer(value)}><span className="option-radio">{answer === value && <i />}</span><span>{label}</span>{answer === value && correct && <Check size={16} />}</button>;
}

function AuthPage({ theme, onToggleTheme, onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Mật khẩu cần có ít nhất 6 ký tự.');
      return;
    }
    if (mode === 'register' && password !== confirmPassword) {
      setError('Mật khẩu nhập lại chưa khớp.');
      return;
    }

    setSubmitting(true);
    try {
      const account = { username: username.trim(), password };
      if (mode === 'register') await api.post('/v1/auth/register', account);
      const response = await api.post('/v1/auth/login', account);
      const token = response.data?.data?.token;
      if (!token) throw new Error('Máy chủ không trả về mã đăng nhập hợp lệ.');
      onAuthenticated(account.username, token);
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Không thể đăng nhập. Hãy thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <ThemeToggle theme={theme} onToggle={onToggleTheme} className="auth-theme-toggle" />
      <section className="auth-card">
        <button className="brand auth-brand" onClick={() => navigate('/')} aria-label="Trở về Hanzi House">
          <span className="brand-mark">汉</span><span className="brand-name">hanzi<span>house</span></span>
        </button>
        <div className="auth-decoration" aria-hidden="true">学</div>
        <div className="auth-eyebrow"><span className="eyebrow-dot" /> HÀNH TRÌNH CỦA RIÊNG BẠN</div>
        <h1>{mode === 'login' ? <>Mừng bạn <span>trở lại.</span></> : <>Bắt đầu <span>hành trình mới.</span></>}</h1>
        <p className="auth-description">Đăng nhập để đồng bộ tiến độ HSK, flashcard và sổ từ cần ôn giữa các thiết bị. Bạn vẫn có thể học mà không cần tài khoản.</p>
        <form className="auth-form" onSubmit={submit}>
          <label>Tên đăng nhập<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required maxLength={100} placeholder="Ví dụ: linhnguyen" /></label>
          <label>Mật khẩu<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={6} placeholder="Ít nhất 6 ký tự" /></label>
          {mode === 'register' && <label>Nhập lại mật khẩu<input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" required minLength={6} placeholder="Nhập lại mật khẩu" /></label>}
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="button-primary auth-submit" type="submit" disabled={submitting}>{submitting ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'} <ArrowRight size={16} /></button>
        </form>
        <div className="auth-switch">{mode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'} <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}> {mode === 'login' ? 'Tạo tài khoản' : 'Đăng nhập'}</button></div>
        <button className="auth-guest-link" type="button" onClick={() => navigate('/')}>Tiếp tục học không cần tài khoản</button>
        <div className="auth-local-note"><Sparkles size={15} /> Khi chưa đăng nhập, tiến độ được lưu trên thiết bị này.</div>
      </section>
    </main>
  );
}

export default App;
