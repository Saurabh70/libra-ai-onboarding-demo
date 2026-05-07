import { FileText, Users, Wrench, Shield, GraduationCap, Calendar } from "lucide-react";

const map = {
  FileText,
  Users,
  Wrench,
  Shield,
  GraduationCap,
  Calendar,
};

export default function KnowledgeIcon({ name, size = 16, className = "" }) {
  const Icon = map[name] || FileText;
  return <Icon size={size} className={className} />;
}
