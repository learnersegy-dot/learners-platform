export interface Course {
  id: string;
  title: string;
  description: string;
  short_description?: string;
  price: number;
  type: "recorded" | "live";
  status: "available" | "draft" | "archived";
  image_url?: string;
  video_url?: string;
  duration?: string;
  level?: string;
  instructor_name?: string;
  category?: string;
  created_at?: string;
  updated_at?: string;
  syllabus?: SyllabusItem[];
}

export interface SyllabusItem {
  title: string;
  duration?: string;
}

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  role: "student" | "lecturer" | "admin";
  created_at?: string;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  status: "pending" | "active" | "rejected";
  payment_method?: string;
  receipt_url?: string;
  created_at?: string;
  course?: Course;
}

export interface CartItem {
  id: string;
  user_id: string;
  course_id: string;
  created_at?: string;
  course?: Course;
}

export interface Application {
  id: string;
  user_id?: string;
  course_id?: string;
  type: "live_course" | "lecturer";
  full_name: string;
  phone: string;
  email?: string;
  notes?: string;
  status: "pending" | "approved" | "rejected";
  created_at?: string;
  course?: Course;
}

export interface Review {
  id: string;
  course_id: string;
  user_id: string;
  rating: number;
  comment?: string;
  created_at?: string;
  user?: Profile;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  video_url?: string;
  duration?: string;
  order_index: number;
  created_at?: string;
}

export interface AdminStats {
  total_users: number;
  total_courses: number;
  total_enrollments: number;
  pending_enrollments: number;
  total_revenue: number;
}