import {
  Bot,
  Braces,
  Clock,
  Code2,
  Cpu,
  FileCode,
  FolderGit2,
  Laptop,
  Layout,
  Lightbulb,
  MessageSquare,
  Palette,
  Sparkles,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import type { SkillItem } from '../data/portfolioData';

export function SkillIcon({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: SkillItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'java':
      return <Cpu className={className} aria-hidden="true" />;
    case 'c':
      return <Terminal className={className} aria-hidden="true" />;
    case 'python':
      return <Code2 className={className} aria-hidden="true" />;
    case 'html':
      return <FileCode className={className} aria-hidden="true" />;
    case 'css':
      return <Palette className={className} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={className} aria-hidden="true" />;
    case 'webdesign':
      return <Layout className={className} aria-hidden="true" />;
    case 'vscode':
      return <Laptop className={className} aria-hidden="true" />;
    case 'github':
      return <FolderGit2 className={className} aria-hidden="true" />;
    case 'problem':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'programming':
      return <Code2 className={className} aria-hidden="true" />;
    case 'chatgpt':
      return <Bot className={className} aria-hidden="true" />;
    case 'gemini':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'communication':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'teamwork':
      return <Users className={className} aria-hidden="true" />;
    case 'time':
      return <Clock className={className} aria-hidden="true" />;
    case 'learning':
      return <Zap className={className} aria-hidden="true" />;
  }
}
