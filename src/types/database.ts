export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole =
  | "admin"
  | "orga"
  | "area_lead"
  | "station_lead"
  | "helper"
  | "viewer";

export type TaskStatus =
  | "open"
  | "in_progress"
  | "blocked"
  | "done"
  | "archived";

export type TaskPriority =
  | "low"
  | "medium"
  | "important"
  | "urgent"
  | "critical";

export type IncidentStatus =
  | "new"
  | "accepted"
  | "in_progress"
  | "resolved"
  | "closed";

export type IncidentPriority = "low" | "medium" | "high" | "critical";

export type StationStatus = "not_started" | "green" | "yellow" | "red" | "done";

export type FeedbackStatus =
  | "new"
  | "reviewed"
  | "converted"
  | "rejected"
  | "closed";

export type FeedbackSeverity = "low" | "medium" | "high" | "critical";

export type FeedbackSourceType =
  | "participant"
  | "helper"
  | "orga"
  | "area_lead"
  | "document"
  | "email"
  | "form";

export type Database = {
  public: {
    Tables: {
      events: {
        Row: {
          id: string;
          name: string;
          slug: string;
          year: number;
          start_date: string | null;
          end_date: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["events"]["Row"]> & {
          name: string;
          slug: string;
          year: number;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Row"]>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          user_id: string;
          display_name: string | null;
          email: string | null;
          phone: string | null;
          role: UserRole;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & {
          user_id: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      areas: {
        Row: {
          id: string;
          event_id: string;
          name: string;
          slug: string;
          description: string | null;
          responsible_user_id: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["areas"]["Row"]> & {
          event_id: string;
          name: string;
          slug: string;
        };
        Update: Partial<Database["public"]["Tables"]["areas"]["Row"]>;
        Relationships: [];
      };
      stations: {
        Row: {
          id: string;
          event_id: string;
          area_id: string | null;
          name: string;
          slug: string;
          description: string | null;
          location: string | null;
          responsible_user_id: string | null;
          status: StationStatus;
          visible_to_helpers: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["stations"]["Row"]> & {
          event_id: string;
          name: string;
          slug: string;
        };
        Update: Partial<Database["public"]["Tables"]["stations"]["Row"]>;
        Relationships: [];
      };
      tasks: {
        Row: {
          id: string;
          event_id: string;
          area_id: string | null;
          station_id: string | null;
          title: string;
          description: string | null;
          status: TaskStatus;
          priority: TaskPriority;
          owner_id: string | null;
          source: string;
          external_id: string | null;
          start_date: string | null;
          due_date: string | null;
          turnier_day: string | null;
          progress: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["tasks"]["Row"]> & {
          event_id: string;
          title: string;
        };
        Update: Partial<Database["public"]["Tables"]["tasks"]["Row"]>;
        Relationships: [];
      };
      task_checklist_items: {
        Row: {
          id: string;
          task_id: string;
          title: string;
          is_done: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<
          Database["public"]["Tables"]["task_checklist_items"]["Row"]
        > & {
          task_id: string;
          title: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["task_checklist_items"]["Row"]
        >;
        Relationships: [];
      };
      incidents: {
        Row: {
          id: string;
          event_id: string;
          area_id: string | null;
          station_id: string | null;
          title: string;
          description: string | null;
          priority: IncidentPriority;
          status: IncidentStatus;
          reported_by_profile_id: string | null;
          reported_by_name: string | null;
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
          resolved_at: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["incidents"]["Row"]> & {
          event_id: string;
          title: string;
        };
        Update: Partial<Database["public"]["Tables"]["incidents"]["Row"]>;
        Relationships: [];
      };
      knowledge_articles: {
        Row: {
          id: string;
          event_id: string;
          title: string;
          slug: string;
          category: string;
          content: string;
          helper_visible: boolean;
          station_id: string | null;
          source: string | null;
          last_reviewed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<
          Database["public"]["Tables"]["knowledge_articles"]["Row"]
        > & {
          event_id: string;
          title: string;
          slug: string;
          category: string;
          content: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["knowledge_articles"]["Row"]
        >;
        Relationships: [];
      };
      feedback_items: {
        Row: {
          id: string;
          event_id: string;
          source_event_year: number | null;
          source_type: FeedbackSourceType;
          source_name: string | null;
          category: string;
          title: string;
          content: string;
          severity: FeedbackSeverity;
          status: FeedbackStatus;
          linked_area_id: string | null;
          linked_station_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<
          Database["public"]["Tables"]["feedback_items"]["Row"]
        > & {
          event_id: string;
          title: string;
          content: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["feedback_items"]["Row"]
        >;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
