import React from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, AIConversation } from "@/src/lib/db";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Plus, Trash2, Clock, Search, History as HistoryIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface ChatSidebarProps {
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
}

export function ChatSidebar({ activeId, onSelect, onNew }: ChatSidebarProps) {
  const conversations = useLiveQuery(() => db.conversations.orderBy("lastUpdatedAt").reverse().toArray());
  const [search, setSearch] = React.useState("");

  const filtered = conversations?.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const deleteConversation = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await db.messages.where("conversationId").equals(id).delete();
    await db.conversations.delete(id);
  };

  return (
    <div className="w-80 flex flex-col h-full bg-card/50 border-r border-border/40 backdrop-blur-sm overflow-hidden">
      <div className="p-4 space-y-4">
        <Button onClick={onNew} className="w-full justify-start gap-2 shadow-sm shadow-primary/20" variant="default">
          <Plus className="h-4 w-4" />
          New Assessment
        </Button>
        
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search history..." 
            className="pl-9 bg-muted/30 border-none h-9 text-xs"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <ScrollArea className="flex-1 px-2 pb-4">
        <div className="space-y-1">
          {filtered?.map((conv) => (
            <div
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={cn(
                "group relative p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-muted/50 border border-transparent",
                activeId === conv.id ? "bg-muted border-border/50 shadow-sm" : ""
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "p-2 rounded-lg shrink-0",
                  activeId === conv.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground group-hover:text-primary transition-colors"
                )}>
                  <MessageSquare className="h-4 w-4" />
                </div>
                
                <div className="flex-1 overflow-hidden">
                  <h4 className={cn(
                    "text-xs font-bold truncate",
                    activeId === conv.id ? "text-primary" : "text-foreground"
                  )}>
                    {conv.title || "Untitled Assessment"}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                      {formatDistanceToNow(conv.lastUpdatedAt)} ago
                    </span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive shrink-0"
                  onClick={(e) => deleteConversation(e, conv.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}

          {conversations?.length === 0 && (
            <div className="flex flex-col items-center justify-center p-8 text-center opacity-40">
              <HistoryIcon className="h-8 w-8 mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                No past assessments<br/>found locally.
              </p>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border/40 bg-muted/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Storage: local</span>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono">v2.0.4</span>
        </div>
      </div>
    </div>
  );
}
