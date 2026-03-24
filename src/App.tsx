import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Library, Flower, User, BookOpen, Leaf, Sparkles, Moon, Sun, ChevronRight, CheckCircle2, Circle, ArrowLeft, Quote } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';
import { BOOKS, DAILY_QUOTES } from './constants';
import { Book, Chapter, UserProgress, Mood, GrowthTask } from './types';

// --- Components ---

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Garden' },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'tracker', icon: Flower, label: 'Growth' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:left-0 md:w-20 md:h-full bg-white/80 backdrop-blur-xl border-t md:border-t-0 md:border-r border-lilies-soft-purple z-50 flex md:flex-col items-center justify-around md:justify-center gap-8 py-4 px-2">
      <div className="hidden md:flex mb-auto pt-4">
        <Flower className="w-8 h-8 text-lilies-primary" />
      </div>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            activeTab === tab.id ? "text-lilies-primary scale-110" : "text-lilies-ink/40 hover:text-lilies-primary/60"
          )}
        >
          <tab.icon className="w-6 h-6" />
          <span className="text-[10px] uppercase tracking-widest font-medium md:hidden">{tab.label}</span>
        </button>
      ))}
      <div className="hidden md:flex mt-auto pb-4">
        <Sparkles className="w-6 h-6 text-lilies-gold opacity-50" />
      </div>
    </nav>
  );
};

const HomeView = ({ progress, onSelectBook, onSelectMood }: { progress: UserProgress, onSelectBook: (book: Book) => void, onSelectMood: (mood: Mood) => void }) => {
  const quote = DAILY_QUOTES[Math.floor(Math.random() * DAILY_QUOTES.length)];
  const lastBook = BOOKS.find(b => b.id === progress.lastReadBookId);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pt-12 pb-32 px-6"
    >
      <header className="mb-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block p-3 bg-lilies-soft-purple rounded-full mb-6"
        >
          <Flower className="w-8 h-8 text-lilies-primary" />
        </motion.div>
        <h1 className="text-5xl font-display mb-4 italic">Your Garden</h1>
        <p className="text-lilies-ink/60 font-serif italic text-lg">"Grow quietly, but powerfully."</p>
      </header>

      <section className="glass-card rounded-3xl p-8 mb-12 relative overflow-hidden">
        <Quote className="absolute -top-4 -left-4 w-24 h-24 text-lilies-primary/5 -rotate-12" />
        <div className="relative z-10 text-center">
          <p className="text-2xl font-serif italic text-lilies-ink/80 leading-relaxed mb-4">
            {quote}
          </p>
          <div className="w-12 h-px bg-lilies-gold/30 mx-auto" />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-lilies-ink/40 mb-6">Continue Reading</h2>
          {lastBook ? (
            <div 
              onClick={() => onSelectBook(lastBook)}
              className="group cursor-pointer bg-white rounded-2xl p-4 border border-lilies-soft-purple hover:border-lilies-primary transition-all shadow-sm hover:shadow-md flex gap-4"
            >
              <img src={lastBook.coverImage} className="w-20 h-28 object-cover rounded-lg shadow-sm" alt="" referrerPolicy="no-referrer" />
              <div className="flex flex-col justify-center">
                <h3 className="text-xl font-serif mb-1 group-hover:text-lilies-primary transition-colors">{lastBook.title}</h3>
                <p className="text-sm text-lilies-ink/50 italic mb-2">{lastBook.author}</p>
                <div className="w-full bg-lilies-soft-purple h-1 rounded-full overflow-hidden">
                  <div className="bg-lilies-primary h-full w-1/3" />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-lilies-soft-purple/30 border border-dashed border-lilies-soft-purple rounded-2xl p-8 text-center">
              <BookOpen className="w-8 h-8 text-lilies-primary/40 mx-auto mb-2" />
              <p className="text-lilies-ink/40 italic">Start your first journey in the library.</p>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-lilies-ink/40 mb-6">Today's Growth Steps</h2>
          <div className="space-y-3">
            {progress.tasks.filter(t => !t.completed).slice(0, 3).map(task => (
              <div key={task.id} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-lilies-soft-purple shadow-sm">
                <Circle className="w-5 h-5 text-lilies-secondary" />
                <span className="text-sm font-medium">{task.title}</span>
              </div>
            ))}
            {progress.tasks.filter(t => !t.completed).length === 0 && (
              <div className="p-4 bg-lilies-soft-green/50 rounded-xl border border-lilies-soft-green text-center">
                <Sparkles className="w-5 h-5 text-lilies-secondary mx-auto mb-1" />
                <p className="text-xs text-lilies-secondary font-medium italic">All steps taken for now. Bloom on.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-lilies-ink/40 mb-8 text-center">How do you feel?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {(['lost', 'unmotivated', 'overwhelmed', 'peaceful'] as Mood[]).map(mood => (
            <button
              key={mood}
              onClick={() => onSelectMood(mood)}
              className="px-6 py-3 rounded-full border border-lilies-soft-purple hover:bg-lilies-primary hover:text-white transition-all text-sm font-medium capitalize"
            >
              I feel {mood}
            </button>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const LibraryView = ({ onSelectBook }: { onSelectBook: (book: Book) => void }) => {
  const categories = ['Self-Discovery', 'Discipline', 'Mental Peace', 'Motivation', 'Habits'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto pt-12 pb-32 px-6"
    >
      <header className="mb-12">
        <h1 className="text-4xl font-display italic mb-2">Garden of Books</h1>
        <p className="text-lilies-ink/50 font-serif italic">Choose a path for your growth.</p>
      </header>

      {categories.map(cat => (
        <section key={cat} className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-lilies-ink/40 mb-6 border-b border-lilies-soft-purple pb-2">{cat}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {BOOKS.filter(b => b.category === cat).map(book => (
              <motion.div
                key={book.id}
                whileHover={{ y: -5 }}
                onClick={() => onSelectBook(book)}
                className="cursor-pointer group"
              >
                <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-md mb-3 relative">
                  <img src={book.coverImage} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={book.title} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <BookOpen className="text-white w-8 h-8" />
                  </div>
                </div>
                <h3 className="font-serif text-lg leading-tight group-hover:text-lilies-primary transition-colors">{book.title}</h3>
                <p className="text-xs text-lilies-ink/40 italic">{book.author}</p>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </motion.div>
  );
};

const ReaderView = ({ book, onBack, onCompleteChapter }: { book: Book, onBack: () => void, onCompleteChapter: (chapterId: string) => void }) => {
  const [currentChapterIndex, setCurrentChapterIndex] = React.useState(0);
  const [showReflection, setShowReflection] = React.useState(false);
  const [reflection, setReflection] = React.useState('');
  const chapter = book.chapters[currentChapterIndex];

  const handleNext = () => {
    if (currentChapterIndex < book.chapters.length - 1) {
      setCurrentChapterIndex(prev => prev + 1);
      setShowReflection(false);
      setReflection('');
      window.scrollTo(0, 0);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-lilies-bg">
      <nav className="fixed top-0 left-0 right-0 h-16 bg-lilies-bg/80 backdrop-blur-md border-b border-lilies-soft-purple z-50 flex items-center px-6 justify-between">
        <button onClick={onBack} className="p-2 hover:bg-lilies-soft-purple rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <h2 className="text-sm font-display italic">{book.title}</h2>
          <p className="text-[10px] uppercase tracking-widest text-lilies-ink/40">Chapter {currentChapterIndex + 1} of {book.chapters.length}</p>
        </div>
        <div className="w-10" />
      </nav>

      <main className="max-w-2xl mx-auto pt-32 pb-40 px-6">
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12 text-center">
            <Leaf className="w-8 h-8 text-lilies-secondary mx-auto mb-6 opacity-40" />
            <p className="text-xl font-serif italic text-lilies-ink/70 leading-relaxed max-w-lg mx-auto mb-8">
              "{chapter.openingThought}"
            </p>
            <div className="w-16 h-px bg-lilies-gold/20 mx-auto" />
          </div>

          <div className="markdown-body mb-16">
            <ReactMarkdown>{chapter.content}</ReactMarkdown>
          </div>

          <section className="bg-lilies-soft-green/30 rounded-3xl p-8 mb-12 border border-lilies-soft-green">
            <h3 className="text-sm uppercase tracking-widest font-medium text-lilies-secondary mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> The Insight
            </h3>
            <p className="text-xl font-serif italic mb-6">{chapter.insight}</p>
            <div className="p-4 bg-white/50 rounded-xl text-sm italic text-lilies-ink/60">
              {chapter.realExample}
            </div>
          </section>

          <section className="bg-lilies-soft-purple/30 rounded-3xl p-8 mb-12 border border-lilies-soft-purple">
            <h3 className="text-sm uppercase tracking-widest font-medium text-lilies-primary mb-4 flex items-center gap-2">
              <Leaf className="w-4 h-4" /> Growth Step
            </h3>
            <p className="text-lg font-serif mb-6">{chapter.growthStep}</p>
            <button 
              onClick={() => onCompleteChapter(chapter.id)}
              className="w-full py-4 bg-lilies-primary text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> I commit to this step
            </button>
          </section>

          {!showReflection ? (
            <button 
              onClick={() => setShowReflection(true)}
              className="w-full py-8 border-2 border-dashed border-lilies-soft-purple rounded-3xl text-lilies-primary/60 hover:text-lilies-primary hover:bg-lilies-soft-purple/20 transition-all font-serif italic text-xl"
            >
              Take a moment to reflect...
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-lilies-soft-purple"
            >
              <h3 className="text-xl font-serif italic mb-4">{chapter.reflectionPrompt}</h3>
              <textarea 
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="Write your thoughts softly..."
                className="w-full h-40 p-4 bg-lilies-bg rounded-xl border-none focus:ring-1 focus:ring-lilies-primary font-serif text-lg resize-none mb-6"
              />
              <button 
                onClick={handleNext}
                disabled={!reflection.trim()}
                className="w-full py-4 bg-lilies-ink text-white rounded-xl font-medium disabled:opacity-30 transition-all"
              >
                Continue Journey
              </button>
            </motion.div>
          )}

          <div className="mt-20 text-center opacity-40">
            <p className="font-serif italic text-sm">"{chapter.closingLine}"</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

const GrowthTrackerView = ({ progress }: { progress: UserProgress }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto pt-12 pb-32 px-6"
    >
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-display italic mb-2">Your Growth Journey</h1>
        <p className="text-lilies-ink/50 font-serif italic">Every small step is a bloom.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-card rounded-3xl p-6 text-center">
          <p className="text-[10px] uppercase tracking-widest text-lilies-ink/40 mb-2">Consistency Flame</p>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-lilies-gold" />
            <span className="text-4xl font-display">{progress.streak}</span>
          </div>
          <p className="text-xs text-lilies-ink/40 mt-1 italic">Days growing</p>
        </div>
        <div className="glass-card rounded-3xl p-6 text-center">
          <p className="text-[10px] uppercase tracking-widest text-lilies-ink/40 mb-2">Bloom Level</p>
          <div className="flex items-center justify-center gap-2">
            <Flower className="w-5 h-5 text-lilies-primary" />
            <span className="text-4xl font-display">{progress.bloomLevel}</span>
          </div>
          <p className="text-xs text-lilies-ink/40 mt-1 italic">Current stage</p>
        </div>
        <div className="glass-card rounded-3xl p-6 text-center">
          <p className="text-[10px] uppercase tracking-widest text-lilies-ink/40 mb-2">Growth Steps</p>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-lilies-secondary" />
            <span className="text-4xl font-display">{progress.tasks.filter(t => t.completed).length}</span>
          </div>
          <p className="text-xs text-lilies-ink/40 mt-1 italic">Completed actions</p>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-lilies-ink/40 mb-6">Recent Growth Steps</h2>
        <div className="space-y-4">
          {progress.tasks.map(task => (
            <div key={task.id} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-lilies-soft-purple shadow-sm">
              <div className="flex items-center gap-4">
                <div className={cn("p-2 rounded-full", task.completed ? "bg-lilies-soft-green text-lilies-secondary" : "bg-lilies-soft-purple text-lilies-primary")}>
                  {task.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className={cn("font-medium", task.completed && "line-through opacity-40")}>{task.title}</h4>
                  <p className="text-xs text-lilies-ink/40 italic">{BOOKS.find(b => b.id === task.bookId)?.title}</p>
                </div>
              </div>
              {task.completed && <span className="text-[10px] uppercase tracking-widest text-lilies-secondary font-bold">Bloomed</span>}
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = React.useState('home');
  const [selectedBook, setSelectedBook] = React.useState<Book | null>(null);
  const [progress, setProgress] = React.useState<UserProgress>(() => {
    const saved = localStorage.getItem('lilies_progress');
    return saved ? JSON.parse(saved) : {
      completedChapters: [],
      tasks: [],
      streak: 1,
      bloomLevel: 1,
    };
  });

  React.useEffect(() => {
    localStorage.setItem('lilies_progress', JSON.stringify(progress));
  }, [progress]);

  const handleCompleteChapter = (chapterId: string) => {
    if (!selectedBook) return;
    const chapter = selectedBook.chapters.find(c => c.id === chapterId);
    if (!chapter) return;

    const newTask: GrowthTask = {
      id: Math.random().toString(36).substr(2, 9),
      title: chapter.growthStep,
      description: '',
      completed: false,
      chapterId: chapter.id,
      bookId: selectedBook.id
    };

    setProgress(prev => ({
      ...prev,
      completedChapters: prev.completedChapters.includes(chapterId) ? prev.completedChapters : [...prev.completedChapters, chapterId],
      tasks: [newTask, ...prev.tasks],
      lastReadBookId: selectedBook.id
    }));
  };

  const handleSelectMood = (mood: Mood) => {
    const suggested = BOOKS.find(b => b.moods.includes(mood));
    if (suggested) {
      setSelectedBook(suggested);
    } else {
      setActiveTab('library');
    }
  };

  if (selectedBook) {
    return (
      <ReaderView 
        book={selectedBook} 
        onBack={() => setSelectedBook(null)} 
        onCompleteChapter={handleCompleteChapter}
      />
    );
  }

  return (
    <div className="min-h-screen bg-lilies-bg pb-20 md:pb-0 md:pl-20">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <HomeView 
              key="home" 
              progress={progress} 
              onSelectBook={setSelectedBook} 
              onSelectMood={handleSelectMood}
            />
          )}
          {activeTab === 'library' && (
            <LibraryView 
              key="library" 
              onSelectBook={setSelectedBook} 
            />
          )}
          {activeTab === 'tracker' && (
            <GrowthTrackerView 
              key="tracker" 
              progress={progress} 
            />
          )}
          {activeTab === 'profile' && (
            <div className="max-w-4xl mx-auto pt-12 px-6 text-center">
              <div className="w-32 h-32 bg-lilies-soft-purple rounded-full mx-auto mb-6 flex items-center justify-center">
                <User className="w-16 h-16 text-lilies-primary" />
              </div>
              <h1 className="text-3xl font-display italic mb-2">Your Journey</h1>
              <p className="text-lilies-ink/50 font-serif italic mb-8">Growing since March 2026</p>
              <div className="w-full h-px bg-lilies-soft-purple mb-8" />
              <p className="text-lilies-ink/40 italic">More profile features blooming soon...</p>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
