import {
  Users,
  Mail,
  Hash,
  Ticket,
  FolderPlus,
  GraduationCap,
  Calendar,
  Send,
} from "lucide-react";

const map = {
  Users,
  Mail,
  Hash,
  Ticket,
  FolderPlus,
  GraduationCap,
  Calendar,
  Send,
};

export default function ToolIcon({ name, size = 14, className = "" }) {
  const Icon = map[name] || Users;
  return <Icon size={size} className={className} />;
}
