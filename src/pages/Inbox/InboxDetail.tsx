import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { INITIAL_USERS } from "@/data/initialModel";
import { INBOXES } from "@/data/inboxesModel";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, ExternalLink, MoreVertical, Phone, ArrowRight, ExternalLink as ExtLink } from "lucide-react";
import { Switch } from "@/components/ui/switch";

// ... rest of file unchanged ...