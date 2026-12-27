import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Bot, Send, X } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';

const ACCUEIL = {
  role: 'assistant',
  text: "Bonjour ! Je suis l'assistant ElectroLink. Dites-moi ce que vous cherchez et votre budget.",
};

const SUGGESTIONS = [
  'Je cherche un smartphone',
  'Un cadeau à moins de 1000 MAD',
  'Quels casques avez-vous ?',
];

// Transforme [nom](/product/10) en lien vers la fiche, et **texte** en gras
function MessageText({ text, onNavigate }) {
  const parts = text.split(/(\[[^\]]+\]\(\/product\/\d+\)|\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    const lien = part.match(/^\[([^\]]+)\]\((\/product\/\d+)\)$/);
    if (lien) {
      return (
        <Link
          key={index}
          to={lien[2]}
          onClick={onNavigate}
          className="font-bold text-electro-cyan underline underline-offset-2 hover:text-white"
        >
          {lien[1]}
        </Link>
      );
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([ACCUEIL]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, loading, isOpen]);

  const sendMessage = async (text) => {
    const message = text.trim();
    if (!message || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: message }]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/chat`, { message });
      setMessages((prev) => [...prev, { role: 'assistant', text: response.data.reply }]);
    } catch (err) {
      console.error('Erreur chat:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: err.response?.data?.message || "L'assistant est indisponible pour le moment. Réessayez dans un instant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Sur mobile, fermer le chat quand le client ouvre une fiche produit
  const handleNavigate = () => {
    if (window.innerWidth < 640) setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Ouvrir l'assistant"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-electro-blue to-electro-cyan px-7 py-4 text-xl font-bold text-white shadow-2xl transition hover:scale-105"
      >
        <Bot className="h-7 w-7" /> Assistant
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Assistant ElectroLink"
      className="fixed bottom-4 right-4 z-50 flex h-[760px] max-h-[calc(100dvh-2rem)] w-[520px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-electro-cyan/30 bg-[#0B1220] shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(56,189,248,0.15)]"
    >
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-700 to-cyan-700 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
            <Bot className="h-7 w-7 text-white" />
          </span>
          <div>
            <p className="text-xl font-bold text-white sm:text-2xl">Assistant ElectroLink</p>
            <p className="text-sm text-white/85 sm:text-base">Réponses générées par IA</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Fermer l'assistant"
          className="rounded-xl p-2 text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <X className="h-7 w-7" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {messages.map((message, index) => (
          <div key={index} className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.role === 'assistant' && (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-cyan-700">
                <Bot className="h-5 w-5 text-white" />
              </span>
            )}
            <div
              dir="auto"
              className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-5 py-4 text-lg leading-relaxed sm:text-xl sm:leading-relaxed ${
                message.role === 'user'
                  ? 'rounded-br-md bg-gradient-to-r from-blue-600 to-cyan-700 text-white'
                  : 'rounded-bl-md bg-[#1C2740] text-gray-100'
              }`}
            >
              {message.role === 'user'
                ? message.text
                : <MessageText text={message.text} onNavigate={handleNavigate} />}
            </div>
          </div>
        ))}

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="rounded-full border border-electro-cyan/40 px-5 py-2.5 text-base font-medium text-electro-cyan sm:text-lg transition hover:bg-electro-cyan/10"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div role="status" aria-label="L'assistant écrit" className="ml-11 flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-[#1C2740] px-5 py-4">
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                className="h-2.5 w-2.5 animate-bounce rounded-full bg-electro-cyan"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-[#11182B] p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          autoFocus
          aria-label="Votre message"
          placeholder="Écrivez votre question..."
          className="min-w-0 flex-1 rounded-full border border-electro-border bg-electro-bg px-5 py-4 text-lg text-white sm:text-xl outline-none placeholder:text-gray-500 focus:border-electro-cyan"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Envoyer"
          className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-700 p-4 text-white transition hover:brightness-125 disabled:opacity-40"
        >
          <Send className="h-6 w-6" />
        </button>
      </form>
    </div>
  );
}