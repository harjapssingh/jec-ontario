import { Link } from "react-router-dom";
import Arrow from "./Arrow";

type ActionLinkProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
};

export default function ActionLink({ to, children, className = "" }: ActionLinkProps) {
  return (
    <Link className={`action-link ${className}`} to={to}>
      <span>{children}</span>
      <Arrow className="action-link__icon" />
    </Link>
  );
}
