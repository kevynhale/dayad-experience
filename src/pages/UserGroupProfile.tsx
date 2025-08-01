import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Users, ChevronLeft } from "lucide-react";
import { INITIAL_USER_GROUPS } from "@/components/UserGroupsTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { UserTable } from "@/components/UserTable";
import { INITIAL_USERS, UserType } from "@/data/initialModel"; // Fixed import

// ... rest of file unchanged ...