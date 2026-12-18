export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      access_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          phone: string | null
          reason: string | null
          requested_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          phone?: string | null
          reason?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          phone?: string | null
          reason?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_passwords: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          password_hash: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          password_hash: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          password_hash?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string | null
          id: string
          is_admin: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id: string
          is_admin?: boolean | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_admin?: boolean | null
        }
        Relationships: []
      }
      ai_access_requests: {
        Row: {
          created_at: string | null
          feature_name: string
          id: string
          justification: string | null
          requested_at: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string | null
          user_email: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          feature_name?: string
          id?: string
          justification?: string | null
          requested_at?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string | null
          user_email: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string | null
          feature_name?: string
          id?: string
          justification?: string | null
          requested_at?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string | null
          user_email?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      ai_feature_permissions: {
        Row: {
          created_at: string | null
          disabled_at: string | null
          enabled_at: string | null
          enabled_by: string | null
          feature_name: string
          id: string
          updated_at: string | null
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          disabled_at?: string | null
          enabled_at?: string | null
          enabled_by?: string | null
          feature_name?: string
          id?: string
          updated_at?: string | null
          user_email: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          disabled_at?: string | null
          enabled_at?: string | null
          enabled_by?: string | null
          feature_name?: string
          id?: string
          updated_at?: string | null
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage_tracking: {
        Row: {
          ai_provider: string
          api_calls_count: number | null
          confidence_score: number | null
          created_at: string | null
          equipment_id: string | null
          error_message: string | null
          estimated_cost_usd: number | null
          feature_name: string
          id: string
          operation_type: string
          response_time_ms: number | null
          session_id: string | null
          success: boolean | null
          tokens_input: number | null
          tokens_output: number | null
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_provider: string
          api_calls_count?: number | null
          confidence_score?: number | null
          created_at?: string | null
          equipment_id?: string | null
          error_message?: string | null
          estimated_cost_usd?: number | null
          feature_name?: string
          id?: string
          operation_type: string
          response_time_ms?: number | null
          session_id?: string | null
          success?: boolean | null
          tokens_input?: number | null
          tokens_output?: number | null
          user_email: string
          user_id: string
        }
        Update: {
          ai_provider?: string
          api_calls_count?: number | null
          confidence_score?: number | null
          created_at?: string | null
          equipment_id?: string | null
          error_message?: string | null
          estimated_cost_usd?: number | null
          feature_name?: string
          id?: string
          operation_type?: string
          response_time_ms?: number | null
          session_id?: string | null
          success?: boolean | null
          tokens_input?: number | null
          tokens_output?: number | null
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      annual_chiller_pm: {
        Row: {
          ai_analysis_json: Json | null
          chiller_age_years: number | null
          chiller_model: string | null
          chiller_serial: string | null
          company_id: string | null
          completion_date: string | null
          created_at: string | null
          equipment_id: string
          id: string
          inspection_date: string
          inspection_year: number
          labor_cost_total: number | null
          labor_hours_total: number | null
          location_id: string | null
          next_annual_due: string | null
          notes: string | null
          operating_hours_at_inspection: number | null
          overall_risk_level: string | null
          overall_risk_score: number | null
          parts_cost_total: number | null
          requires_immediate_action: boolean | null
          reviewed_at: string | null
          reviewed_by: string | null
          scheduled_date: string | null
          status: string | null
          technician_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_analysis_json?: Json | null
          chiller_age_years?: number | null
          chiller_model?: string | null
          chiller_serial?: string | null
          company_id?: string | null
          completion_date?: string | null
          created_at?: string | null
          equipment_id: string
          id?: string
          inspection_date: string
          inspection_year: number
          labor_cost_total?: number | null
          labor_hours_total?: number | null
          location_id?: string | null
          next_annual_due?: string | null
          notes?: string | null
          operating_hours_at_inspection?: number | null
          overall_risk_level?: string | null
          overall_risk_score?: number | null
          parts_cost_total?: number | null
          requires_immediate_action?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_date?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
        }
        Update: {
          ai_analysis_json?: Json | null
          chiller_age_years?: number | null
          chiller_model?: string | null
          chiller_serial?: string | null
          company_id?: string | null
          completion_date?: string | null
          created_at?: string | null
          equipment_id?: string
          id?: string
          inspection_date?: string
          inspection_year?: number
          labor_cost_total?: number | null
          labor_hours_total?: number | null
          location_id?: string | null
          next_annual_due?: string | null
          notes?: string | null
          operating_hours_at_inspection?: number | null
          overall_risk_level?: string | null
          overall_risk_score?: number | null
          parts_cost_total?: number | null
          requires_immediate_action?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_date?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "annual_chiller_pm_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_chiller_pm_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_chiller_pm_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_chiller_pm_overall_risk_level_fkey"
            columns: ["overall_risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "annual_chiller_pm_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_chiller_pm_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_health: {
        Row: {
          age_years: number | null
          calculated_at: string | null
          corrective_wo_12m_count: number | null
          equipment_id: string
          health_score: number
          id: string
          open_wo_count: number | null
          pm_compliance_pct: number | null
          risk_level: string
        }
        ComputedFields: never
        Insert: {
          age_years?: number | null
          calculated_at?: string | null
          corrective_wo_12m_count?: number | null
          equipment_id: string
          health_score: number
          id?: string
          open_wo_count?: number | null
          pm_compliance_pct?: number | null
          risk_level: string
        }
        Update: {
          age_years?: number | null
          calculated_at?: string | null
          corrective_wo_12m_count?: number | null
          equipment_id?: string
          health_score?: number
          id?: string
          open_wo_count?: number | null
          pm_compliance_pct?: number | null
          risk_level?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_health_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: true
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: unknown
          metadata: Json | null
          new_values: Json | null
          old_values: Json | null
          reason: string | null
          record_id: string | null
          session_id: string | null
          table_name: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          new_values?: Json | null
          old_values?: Json | null
          reason?: string | null
          record_id?: string | null
          session_id?: string | null
          table_name: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          new_values?: Json | null
          old_values?: Json | null
          reason?: string | null
          record_id?: string | null
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      auto_replies: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          message: string
          organization_id: string | null
          phone_number_id: string | null
          trigger_conditions: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          message: string
          organization_id?: string | null
          phone_number_id?: string | null
          trigger_conditions?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          message?: string
          organization_id?: string | null
          phone_number_id?: string | null
          trigger_conditions?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_replies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_replies_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
        ]
      }
      automated_work_orders: {
        Row: {
          alert_id: string | null
          asset_id: string
          assigned_at: string | null
          assigned_team: string | null
          company_id: string | null
          completed_at: string | null
          created_at: string
          description: string
          due_hours: number
          id: string
          priority: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          asset_id: string
          assigned_at?: string | null
          assigned_team?: string | null
          company_id?: string | null
          completed_at?: string | null
          created_at?: string
          description: string
          due_hours: number
          id?: string
          priority: string
          status?: string
          title: string
        }
        Update: {
          alert_id?: string | null
          asset_id?: string
          assigned_at?: string | null
          assigned_team?: string | null
          company_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string
          due_hours?: number
          id?: string
          priority?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      call_routing_rules: {
        Row: {
          actions: Json | null
          conditions: Json | null
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string | null
          phone_number_id: string | null
          priority: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actions?: Json | null
          conditions?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id?: string | null
          phone_number_id?: string | null
          priority?: number | null
          updated_at?: string
        }
        Update: {
          actions?: Json | null
          conditions?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string | null
          phone_number_id?: string | null
          priority?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_routing_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_routing_rules_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
        ]
      }
      call_settings: {
        Row: {
          business_hours: Json | null
          call_recording_enabled: boolean | null
          created_at: string
          do_not_disturb: boolean | null
          forward_to_numbers: string[] | null
          id: string
          ring_duration_seconds: number | null
          updated_at: string
          user_id: string | null
          voicemail_enabled: boolean | null
        }
        ComputedFields: never
        Insert: {
          business_hours?: Json | null
          call_recording_enabled?: boolean | null
          created_at?: string
          do_not_disturb?: boolean | null
          forward_to_numbers?: string[] | null
          id?: string
          ring_duration_seconds?: number | null
          updated_at?: string
          user_id?: string | null
          voicemail_enabled?: boolean | null
        }
        Update: {
          business_hours?: Json | null
          call_recording_enabled?: boolean | null
          created_at?: string
          do_not_disturb?: boolean | null
          forward_to_numbers?: string[] | null
          id?: string
          ring_duration_seconds?: number | null
          updated_at?: string
          user_id?: string | null
          voicemail_enabled?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "call_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
        ]
      }
      calls: {
        Row: {
          answered_at: string | null
          call_sid: string | null
          created_at: string
          direction: Database["public"]["Enums"]["call_direction"]
          duration_seconds: number | null
          ended_at: string | null
          from_number: string
          id: string
          organization_id: string | null
          phone_number_id: string | null
          recording_url: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["call_status"]
          to_number: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          call_sid?: string | null
          created_at?: string
          direction: Database["public"]["Enums"]["call_direction"]
          duration_seconds?: number | null
          ended_at?: string | null
          from_number: string
          id?: string
          organization_id?: string | null
          phone_number_id?: string | null
          recording_url?: string | null
          started_at?: string | null
          status: Database["public"]["Enums"]["call_status"]
          to_number: string
          user_id?: string | null
        }
        Update: {
          answered_at?: string | null
          call_sid?: string | null
          created_at?: string
          direction?: Database["public"]["Enums"]["call_direction"]
          duration_seconds?: number | null
          ended_at?: string | null
          from_number?: string
          id?: string
          organization_id?: string | null
          phone_number_id?: string | null
          recording_url?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["call_status"]
          to_number?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calls_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_rate_limit_analytics: {
        Row: {
          cost_usd: number
          created_at: string
          event_type: string
          had_override: boolean
          id: string
          identifier: string
          identifier_type: string
          limit_type: string | null
          messages_count: number
          metadata: Json | null
          session_id: string | null
          tokens_used: number
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number
          created_at?: string
          event_type: string
          had_override?: boolean
          id?: string
          identifier: string
          identifier_type: string
          limit_type?: string | null
          messages_count?: number
          metadata?: Json | null
          session_id?: string | null
          tokens_used?: number
        }
        Update: {
          cost_usd?: number
          created_at?: string
          event_type?: string
          had_override?: boolean
          id?: string
          identifier?: string
          identifier_type?: string
          limit_type?: string | null
          messages_count?: number
          metadata?: Json | null
          session_id?: string | null
          tokens_used?: number
        }
        Relationships: []
      }
      chat_rate_limits: {
        Row: {
          blocked_until: string | null
          cost_usd: number
          created_at: string
          first_message_at: string
          id: string
          identifier: string
          identifier_type: string
          is_blocked: boolean
          last_message_at: string
          messages_count: number
          reset_at: string
          session_id: string | null
          tokens_used: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_until?: string | null
          cost_usd?: number
          created_at?: string
          first_message_at?: string
          id?: string
          identifier: string
          identifier_type?: string
          is_blocked?: boolean
          last_message_at?: string
          messages_count?: number
          reset_at?: string
          session_id?: string | null
          tokens_used?: number
          updated_at?: string
        }
        Update: {
          blocked_until?: string | null
          cost_usd?: number
          created_at?: string
          first_message_at?: string
          id?: string
          identifier?: string
          identifier_type?: string
          is_blocked?: boolean
          last_message_at?: string
          messages_count?: number
          reset_at?: string
          session_id?: string | null
          tokens_used?: number
          updated_at?: string
        }
        Relationships: []
      }
      chat_sessions: {
        Row: {
          created_at: string | null
          email_sent: boolean | null
          id: string
          lead_qualified: boolean | null
          messages: Json[] | null
          session_id: string | null
          updated_at: string | null
          visitor_info: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email_sent?: boolean | null
          id?: string
          lead_qualified?: boolean | null
          messages?: Json[] | null
          session_id?: string | null
          updated_at?: string | null
          visitor_info?: Json | null
        }
        Update: {
          created_at?: string | null
          email_sent?: boolean | null
          id?: string
          lead_qualified?: boolean | null
          messages?: Json[] | null
          session_id?: string | null
          updated_at?: string | null
          visitor_info?: Json | null
        }
        Relationships: []
      }
      chiller_annual_findings: {
        Row: {
          action_date: string | null
          action_taken: string | null
          actual_cost: number | null
          ai_confidence_score: number | null
          ai_recommendation: string | null
          annual_pm_id: string
          category: string | null
          created_at: string | null
          description: string
          estimated_cost: number | null
          finding_number: number | null
          follow_up_date: string | null
          id: string
          is_repeat_finding: boolean | null
          issue_code: string | null
          location_detail: string | null
          parts_required: string[] | null
          prior_finding_id: string | null
          recommended_action: string | null
          requires_follow_up: boolean | null
          resolution_date: string | null
          resolution_notes: string | null
          responsible_party: string | null
          severity: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          action_date?: string | null
          action_taken?: string | null
          actual_cost?: number | null
          ai_confidence_score?: number | null
          ai_recommendation?: string | null
          annual_pm_id: string
          category?: string | null
          created_at?: string | null
          description: string
          estimated_cost?: number | null
          finding_number?: number | null
          follow_up_date?: string | null
          id?: string
          is_repeat_finding?: boolean | null
          issue_code?: string | null
          location_detail?: string | null
          parts_required?: string[] | null
          prior_finding_id?: string | null
          recommended_action?: string | null
          requires_follow_up?: boolean | null
          resolution_date?: string | null
          resolution_notes?: string | null
          responsible_party?: string | null
          severity: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          action_date?: string | null
          action_taken?: string | null
          actual_cost?: number | null
          ai_confidence_score?: number | null
          ai_recommendation?: string | null
          annual_pm_id?: string
          category?: string | null
          created_at?: string | null
          description?: string
          estimated_cost?: number | null
          finding_number?: number | null
          follow_up_date?: string | null
          id?: string
          is_repeat_finding?: boolean | null
          issue_code?: string | null
          location_detail?: string | null
          parts_required?: string[] | null
          prior_finding_id?: string | null
          recommended_action?: string | null
          requires_follow_up?: boolean | null
          resolution_date?: string | null
          resolution_notes?: string | null
          responsible_party?: string | null
          severity?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_annual_findings_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_annual_findings_issue_code_fkey"
            columns: ["issue_code"]
            isOneToOne: false
            referencedRelation: "chiller_ref_issue_codes"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "chiller_annual_findings_prior_finding_id_fkey"
            columns: ["prior_finding_id"]
            isOneToOne: false
            referencedRelation: "chiller_annual_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_annual_findings_severity_fkey"
            columns: ["severity"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_electrical_check: {
        Row: {
          amperage_imbalance_pct: number | null
          amperage_l1: number | null
          amperage_l2: number | null
          amperage_l3: number | null
          annual_pm_id: string
          bearing_temp_drive_end_f: number | null
          bearing_temp_non_drive_f: number | null
          component: string
          contactor_condition: string | null
          control_wiring_condition: string | null
          created_at: string | null
          current_pct_fla: number | null
          id: string
          insulation_resistance_megohms: number | null
          kw_measured: number | null
          nameplate_fla: number | null
          notes: string | null
          overload_functional: boolean | null
          overload_setting_amps: number | null
          power_factor: number | null
          risk_level: string | null
          starter_condition: string | null
          terminal_connections_tight: boolean | null
          updated_at: string | null
          vfd_fault_history_cleared: boolean | null
          vfd_firmware_version: string | null
          vibration_acceptable: boolean | null
          vibration_ips_de: number | null
          vibration_ips_nde: number | null
          voltage_imbalance_pct: number | null
          voltage_l1_l2: number | null
          voltage_l2_l3: number | null
          voltage_l3_l1: number | null
          winding_temp_f: number | null
        }
        ComputedFields: never
        Insert: {
          amperage_imbalance_pct?: number | null
          amperage_l1?: number | null
          amperage_l2?: number | null
          amperage_l3?: number | null
          annual_pm_id: string
          bearing_temp_drive_end_f?: number | null
          bearing_temp_non_drive_f?: number | null
          component: string
          contactor_condition?: string | null
          control_wiring_condition?: string | null
          created_at?: string | null
          current_pct_fla?: number | null
          id?: string
          insulation_resistance_megohms?: number | null
          kw_measured?: number | null
          nameplate_fla?: number | null
          notes?: string | null
          overload_functional?: boolean | null
          overload_setting_amps?: number | null
          power_factor?: number | null
          risk_level?: string | null
          starter_condition?: string | null
          terminal_connections_tight?: boolean | null
          updated_at?: string | null
          vfd_fault_history_cleared?: boolean | null
          vfd_firmware_version?: string | null
          vibration_acceptable?: boolean | null
          vibration_ips_de?: number | null
          vibration_ips_nde?: number | null
          voltage_imbalance_pct?: number | null
          voltage_l1_l2?: number | null
          voltage_l2_l3?: number | null
          voltage_l3_l1?: number | null
          winding_temp_f?: number | null
        }
        Update: {
          amperage_imbalance_pct?: number | null
          amperage_l1?: number | null
          amperage_l2?: number | null
          amperage_l3?: number | null
          annual_pm_id?: string
          bearing_temp_drive_end_f?: number | null
          bearing_temp_non_drive_f?: number | null
          component?: string
          contactor_condition?: string | null
          control_wiring_condition?: string | null
          created_at?: string | null
          current_pct_fla?: number | null
          id?: string
          insulation_resistance_megohms?: number | null
          kw_measured?: number | null
          nameplate_fla?: number | null
          notes?: string | null
          overload_functional?: boolean | null
          overload_setting_amps?: number | null
          power_factor?: number | null
          risk_level?: string | null
          starter_condition?: string | null
          terminal_connections_tight?: boolean | null
          updated_at?: string | null
          vfd_fault_history_cleared?: boolean | null
          vfd_firmware_version?: string | null
          vibration_acceptable?: boolean | null
          vibration_ips_de?: number | null
          vibration_ips_nde?: number | null
          voltage_imbalance_pct?: number | null
          voltage_l1_l2?: number | null
          voltage_l2_l3?: number | null
          voltage_l3_l1?: number | null
          winding_temp_f?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_electrical_check_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_electrical_check_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "chiller_electrical_check_starter_condition_fkey"
            columns: ["starter_condition"]
            isOneToOne: false
            referencedRelation: "chiller_ref_starter_conditions"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_finding_attachments: {
        Row: {
          caption: string | null
          created_at: string | null
          file_name: string
          file_path: string
          file_size_bytes: number | null
          file_type: string
          finding_id: string
          gps_latitude: number | null
          gps_longitude: number | null
          id: string
          is_primary: boolean | null
          mime_type: string | null
          taken_at: string | null
          uploaded_at: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string | null
          file_name: string
          file_path: string
          file_size_bytes?: number | null
          file_type: string
          finding_id: string
          gps_latitude?: number | null
          gps_longitude?: number | null
          id?: string
          is_primary?: boolean | null
          mime_type?: string | null
          taken_at?: string | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string | null
          file_name?: string
          file_path?: string
          file_size_bytes?: number | null
          file_type?: string
          finding_id?: string
          gps_latitude?: number | null
          gps_longitude?: number | null
          id?: string
          is_primary?: boolean | null
          mime_type?: string | null
          taken_at?: string | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_finding_attachments_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "chiller_annual_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_finding_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      chiller_oil_analysis: {
        Row: {
          acid_number_mgkoh_g: number | null
          aluminum_ppm: number | null
          annual_pm_id: string
          appearance: string | null
          copper_ppm: number | null
          created_at: string | null
          current_level_pct: number | null
          dielectric_strength_kv: number | null
          foam_test_passed: boolean | null
          id: string
          iron_ppm: number | null
          lab_recommendations: string | null
          lead_ppm: number | null
          moisture_ppm: number | null
          notes: string | null
          oil_added_gallons: number | null
          oil_capacity_gallons: number | null
          oil_changed: boolean | null
          oil_filter_dp_psig: number | null
          oil_filter_replaced: boolean | null
          oil_heater_functional: boolean | null
          oil_pump_pressure_psig: number | null
          oil_type: string | null
          oxidation_number: number | null
          risk_level: string | null
          sample_collected: boolean | null
          sample_date: string | null
          sample_lab_id: string | null
          silicon_ppm: number | null
          tin_ppm: number | null
          updated_at: string | null
          viscosity_cst_100c: number | null
          viscosity_cst_40c: number | null
        }
        ComputedFields: never
        Insert: {
          acid_number_mgkoh_g?: number | null
          aluminum_ppm?: number | null
          annual_pm_id: string
          appearance?: string | null
          copper_ppm?: number | null
          created_at?: string | null
          current_level_pct?: number | null
          dielectric_strength_kv?: number | null
          foam_test_passed?: boolean | null
          id?: string
          iron_ppm?: number | null
          lab_recommendations?: string | null
          lead_ppm?: number | null
          moisture_ppm?: number | null
          notes?: string | null
          oil_added_gallons?: number | null
          oil_capacity_gallons?: number | null
          oil_changed?: boolean | null
          oil_filter_dp_psig?: number | null
          oil_filter_replaced?: boolean | null
          oil_heater_functional?: boolean | null
          oil_pump_pressure_psig?: number | null
          oil_type?: string | null
          oxidation_number?: number | null
          risk_level?: string | null
          sample_collected?: boolean | null
          sample_date?: string | null
          sample_lab_id?: string | null
          silicon_ppm?: number | null
          tin_ppm?: number | null
          updated_at?: string | null
          viscosity_cst_100c?: number | null
          viscosity_cst_40c?: number | null
        }
        Update: {
          acid_number_mgkoh_g?: number | null
          aluminum_ppm?: number | null
          annual_pm_id?: string
          appearance?: string | null
          copper_ppm?: number | null
          created_at?: string | null
          current_level_pct?: number | null
          dielectric_strength_kv?: number | null
          foam_test_passed?: boolean | null
          id?: string
          iron_ppm?: number | null
          lab_recommendations?: string | null
          lead_ppm?: number | null
          moisture_ppm?: number | null
          notes?: string | null
          oil_added_gallons?: number | null
          oil_capacity_gallons?: number | null
          oil_changed?: boolean | null
          oil_filter_dp_psig?: number | null
          oil_filter_replaced?: boolean | null
          oil_heater_functional?: boolean | null
          oil_pump_pressure_psig?: number | null
          oil_type?: string | null
          oxidation_number?: number | null
          risk_level?: string | null
          sample_collected?: boolean | null
          sample_date?: string | null
          sample_lab_id?: string | null
          silicon_ppm?: number | null
          tin_ppm?: number | null
          updated_at?: string | null
          viscosity_cst_100c?: number | null
          viscosity_cst_40c?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_oil_analysis_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_oil_analysis_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_performance_test: {
        Row: {
          annual_pm_id: string
          capacity_pct: number | null
          chilled_water_return_f: number | null
          chilled_water_supply_f: number | null
          chw_delta_t_f: number | null
          chw_flow_gpm: number | null
          condenser_approach_f: number | null
          condenser_sat_temp_f: number | null
          condenser_water_return_f: number | null
          condenser_water_supply_f: number | null
          cop: number | null
          created_at: string | null
          cw_delta_t_f: number | null
          cw_flow_gpm: number | null
          degradation_since_last_year_pct: number | null
          design_kw_per_ton: number | null
          discharge_pressure_psig: number | null
          efficiency_variance_pct: number | null
          evaporator_approach_f: number | null
          evaporator_sat_temp_f: number | null
          guide_vane_position_pct: number | null
          id: string
          iplv: number | null
          kw_input: number | null
          kw_per_ton: number | null
          lift_psig: number | null
          load_pct: number | null
          meets_design_capacity: boolean | null
          meets_design_efficiency: boolean | null
          motor_amps: number | null
          notes: string | null
          nplv: number | null
          oil_pressure_psig: number | null
          risk_level: string | null
          slide_valve_position_pct: number | null
          suction_pressure_psig: number | null
          test_date: string | null
          test_duration_minutes: number | null
          tons_actual: number | null
          tons_design: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          annual_pm_id: string
          capacity_pct?: number | null
          chilled_water_return_f?: number | null
          chilled_water_supply_f?: number | null
          chw_delta_t_f?: number | null
          chw_flow_gpm?: number | null
          condenser_approach_f?: number | null
          condenser_sat_temp_f?: number | null
          condenser_water_return_f?: number | null
          condenser_water_supply_f?: number | null
          cop?: number | null
          created_at?: string | null
          cw_delta_t_f?: number | null
          cw_flow_gpm?: number | null
          degradation_since_last_year_pct?: number | null
          design_kw_per_ton?: number | null
          discharge_pressure_psig?: number | null
          efficiency_variance_pct?: number | null
          evaporator_approach_f?: number | null
          evaporator_sat_temp_f?: number | null
          guide_vane_position_pct?: number | null
          id?: string
          iplv?: number | null
          kw_input?: number | null
          kw_per_ton?: number | null
          lift_psig?: number | null
          load_pct?: number | null
          meets_design_capacity?: boolean | null
          meets_design_efficiency?: boolean | null
          motor_amps?: number | null
          notes?: string | null
          nplv?: number | null
          oil_pressure_psig?: number | null
          risk_level?: string | null
          slide_valve_position_pct?: number | null
          suction_pressure_psig?: number | null
          test_date?: string | null
          test_duration_minutes?: number | null
          tons_actual?: number | null
          tons_design?: number | null
          updated_at?: string | null
        }
        Update: {
          annual_pm_id?: string
          capacity_pct?: number | null
          chilled_water_return_f?: number | null
          chilled_water_supply_f?: number | null
          chw_delta_t_f?: number | null
          chw_flow_gpm?: number | null
          condenser_approach_f?: number | null
          condenser_sat_temp_f?: number | null
          condenser_water_return_f?: number | null
          condenser_water_supply_f?: number | null
          cop?: number | null
          created_at?: string | null
          cw_delta_t_f?: number | null
          cw_flow_gpm?: number | null
          degradation_since_last_year_pct?: number | null
          design_kw_per_ton?: number | null
          discharge_pressure_psig?: number | null
          efficiency_variance_pct?: number | null
          evaporator_approach_f?: number | null
          evaporator_sat_temp_f?: number | null
          guide_vane_position_pct?: number | null
          id?: string
          iplv?: number | null
          kw_input?: number | null
          kw_per_ton?: number | null
          lift_psig?: number | null
          load_pct?: number | null
          meets_design_capacity?: boolean | null
          meets_design_efficiency?: boolean | null
          motor_amps?: number | null
          notes?: string | null
          nplv?: number | null
          oil_pressure_psig?: number | null
          risk_level?: string | null
          slide_valve_position_pct?: number | null
          suction_pressure_psig?: number | null
          test_date?: string | null
          test_duration_minutes?: number | null
          tons_actual?: number | null
          tons_design?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_performance_test_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_performance_test_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_ref_issue_codes: {
        Row: {
          category: string
          code: string
          created_at: string | null
          default_risk_level: string | null
          description: string | null
          id: string
          is_active: boolean | null
          label: string
          recommended_action: string | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          code: string
          created_at?: string | null
          default_risk_level?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          recommended_action?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          code?: string
          created_at?: string | null
          default_risk_level?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          recommended_action?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_ref_issue_codes_default_risk_level_fkey"
            columns: ["default_risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_ref_leak_locations: {
        Row: {
          category: string | null
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chiller_ref_risk_levels: {
        Row: {
          code: string
          color_hex: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string
          priority_weight: number | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          color_hex?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          priority_weight?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          color_hex?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          priority_weight?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chiller_ref_sight_glass_conditions: {
        Row: {
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string
          severity_score: number | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          severity_score?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          severity_score?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chiller_ref_starter_conditions: {
        Row: {
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string
          risk_score: number | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          risk_score?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          risk_score?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chiller_ref_tube_test_methods: {
        Row: {
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chiller_refrigerant_inspection: {
        Row: {
          acid_ppm: number | null
          acid_test_passed: boolean | null
          added_amount_lbs: number | null
          annual_pm_id: string
          charge_lbs: number | null
          charge_variance_pct: number | null
          created_at: string | null
          discharge_pressure_psig: number | null
          drier_moisture_ppm: number | null
          drier_replaced: boolean | null
          id: string
          leak_detected: boolean | null
          leak_location_code: string | null
          leak_rate_oz_year: number | null
          moisture_indicator_color: string | null
          nameplate_charge_lbs: number | null
          non_condensable_test_passed: boolean | null
          notes: string | null
          purge_unit_cycles: number | null
          purge_unit_hours: number | null
          recovery_amount_lbs: number | null
          refrigerant_type: string | null
          risk_level: string | null
          sight_glass_condition: string | null
          subcooling_f: number | null
          suction_pressure_psig: number | null
          superheat_f: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          acid_ppm?: number | null
          acid_test_passed?: boolean | null
          added_amount_lbs?: number | null
          annual_pm_id: string
          charge_lbs?: number | null
          charge_variance_pct?: number | null
          created_at?: string | null
          discharge_pressure_psig?: number | null
          drier_moisture_ppm?: number | null
          drier_replaced?: boolean | null
          id?: string
          leak_detected?: boolean | null
          leak_location_code?: string | null
          leak_rate_oz_year?: number | null
          moisture_indicator_color?: string | null
          nameplate_charge_lbs?: number | null
          non_condensable_test_passed?: boolean | null
          notes?: string | null
          purge_unit_cycles?: number | null
          purge_unit_hours?: number | null
          recovery_amount_lbs?: number | null
          refrigerant_type?: string | null
          risk_level?: string | null
          sight_glass_condition?: string | null
          subcooling_f?: number | null
          suction_pressure_psig?: number | null
          superheat_f?: number | null
          updated_at?: string | null
        }
        Update: {
          acid_ppm?: number | null
          acid_test_passed?: boolean | null
          added_amount_lbs?: number | null
          annual_pm_id?: string
          charge_lbs?: number | null
          charge_variance_pct?: number | null
          created_at?: string | null
          discharge_pressure_psig?: number | null
          drier_moisture_ppm?: number | null
          drier_replaced?: boolean | null
          id?: string
          leak_detected?: boolean | null
          leak_location_code?: string | null
          leak_rate_oz_year?: number | null
          moisture_indicator_color?: string | null
          nameplate_charge_lbs?: number | null
          non_condensable_test_passed?: boolean | null
          notes?: string | null
          purge_unit_cycles?: number | null
          purge_unit_hours?: number | null
          recovery_amount_lbs?: number | null
          refrigerant_type?: string | null
          risk_level?: string | null
          sight_glass_condition?: string | null
          subcooling_f?: number | null
          suction_pressure_psig?: number | null
          superheat_f?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_refrigerant_inspection_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_refrigerant_inspection_leak_location_code_fkey"
            columns: ["leak_location_code"]
            isOneToOne: false
            referencedRelation: "chiller_ref_leak_locations"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "chiller_refrigerant_inspection_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "chiller_refrigerant_inspection_sight_glass_condition_fkey"
            columns: ["sight_glass_condition"]
            isOneToOne: false
            referencedRelation: "chiller_ref_sight_glass_conditions"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_tube_inspection: {
        Row: {
          annual_pm_id: string
          anode_depletion_pct: number | null
          approach_temp_after_f: number | null
          approach_temp_before_f: number | null
          avg_wall_thickness_mils: number | null
          bundle_type: string
          cleaning_method: string | null
          created_at: string | null
          estimated_remaining_life_years: number | null
          fouling_factor_design: number | null
          fouling_factor_measured: number | null
          fouling_severity: string | null
          fouling_type: string | null
          id: string
          min_wall_thickness_mils: number | null
          next_test_recommended: string | null
          notes: string | null
          original_wall_thickness_mils: number | null
          plugged_pct: number | null
          risk_level: string | null
          sacrificial_anodes_replaced: boolean | null
          test_method: string | null
          tube_count_total: number | null
          tube_sheet_condition: string | null
          tubes_cleaned: boolean | null
          tubes_plugged_new: number | null
          tubes_plugged_previous: number | null
          tubes_plugged_total: number | null
          tubes_tested_count: number | null
          tubes_tested_pct: number | null
          tubes_with_pitting: number | null
          tubes_with_thinning: number | null
          updated_at: string | null
          wall_loss_pct: number | null
          waterbox_condition: string | null
          waterbox_gaskets_replaced: boolean | null
        }
        ComputedFields: never
        Insert: {
          annual_pm_id: string
          anode_depletion_pct?: number | null
          approach_temp_after_f?: number | null
          approach_temp_before_f?: number | null
          avg_wall_thickness_mils?: number | null
          bundle_type: string
          cleaning_method?: string | null
          created_at?: string | null
          estimated_remaining_life_years?: number | null
          fouling_factor_design?: number | null
          fouling_factor_measured?: number | null
          fouling_severity?: string | null
          fouling_type?: string | null
          id?: string
          min_wall_thickness_mils?: number | null
          next_test_recommended?: string | null
          notes?: string | null
          original_wall_thickness_mils?: number | null
          plugged_pct?: number | null
          risk_level?: string | null
          sacrificial_anodes_replaced?: boolean | null
          test_method?: string | null
          tube_count_total?: number | null
          tube_sheet_condition?: string | null
          tubes_cleaned?: boolean | null
          tubes_plugged_new?: number | null
          tubes_plugged_previous?: number | null
          tubes_plugged_total?: number | null
          tubes_tested_count?: number | null
          tubes_tested_pct?: number | null
          tubes_with_pitting?: number | null
          tubes_with_thinning?: number | null
          updated_at?: string | null
          wall_loss_pct?: number | null
          waterbox_condition?: string | null
          waterbox_gaskets_replaced?: boolean | null
        }
        Update: {
          annual_pm_id?: string
          anode_depletion_pct?: number | null
          approach_temp_after_f?: number | null
          approach_temp_before_f?: number | null
          avg_wall_thickness_mils?: number | null
          bundle_type?: string
          cleaning_method?: string | null
          created_at?: string | null
          estimated_remaining_life_years?: number | null
          fouling_factor_design?: number | null
          fouling_factor_measured?: number | null
          fouling_severity?: string | null
          fouling_type?: string | null
          id?: string
          min_wall_thickness_mils?: number | null
          next_test_recommended?: string | null
          notes?: string | null
          original_wall_thickness_mils?: number | null
          plugged_pct?: number | null
          risk_level?: string | null
          sacrificial_anodes_replaced?: boolean | null
          test_method?: string | null
          tube_count_total?: number | null
          tube_sheet_condition?: string | null
          tubes_cleaned?: boolean | null
          tubes_plugged_new?: number | null
          tubes_plugged_previous?: number | null
          tubes_plugged_total?: number | null
          tubes_tested_count?: number | null
          tubes_tested_pct?: number | null
          tubes_with_pitting?: number | null
          tubes_with_thinning?: number | null
          updated_at?: string | null
          wall_loss_pct?: number | null
          waterbox_condition?: string | null
          waterbox_gaskets_replaced?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_tube_inspection_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_tube_inspection_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "chiller_tube_inspection_test_method_fkey"
            columns: ["test_method"]
            isOneToOne: false
            referencedRelation: "chiller_ref_tube_test_methods"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_water_quality: {
        Row: {
          alkalinity_ppm: number | null
          annual_pm_id: string
          bacteria_count_cfu_ml: number | null
          biocide_residual_ppm: number | null
          chlorides_ppm: number | null
          conductivity_umhos: number | null
          copper_ppm: number | null
          created_at: string | null
          cycles_of_concentration: number | null
          hardness_ppm_caco3: number | null
          id: string
          inhibitor_residual_ppm: number | null
          iron_ppm: number | null
          langelier_saturation_index: number | null
          legionella_cfu_l: number | null
          legionella_detected: boolean | null
          notes: string | null
          ph: number | null
          risk_level: string | null
          ryznar_stability_index: number | null
          sample_date: string | null
          sample_location: string | null
          silica_ppm: number | null
          sulfates_ppm: number | null
          total_dissolved_solids_ppm: number | null
          treatment_vendor: string | null
          updated_at: string | null
          water_loop: string
          within_spec: boolean | null
        }
        ComputedFields: never
        Insert: {
          alkalinity_ppm?: number | null
          annual_pm_id: string
          bacteria_count_cfu_ml?: number | null
          biocide_residual_ppm?: number | null
          chlorides_ppm?: number | null
          conductivity_umhos?: number | null
          copper_ppm?: number | null
          created_at?: string | null
          cycles_of_concentration?: number | null
          hardness_ppm_caco3?: number | null
          id?: string
          inhibitor_residual_ppm?: number | null
          iron_ppm?: number | null
          langelier_saturation_index?: number | null
          legionella_cfu_l?: number | null
          legionella_detected?: boolean | null
          notes?: string | null
          ph?: number | null
          risk_level?: string | null
          ryznar_stability_index?: number | null
          sample_date?: string | null
          sample_location?: string | null
          silica_ppm?: number | null
          sulfates_ppm?: number | null
          total_dissolved_solids_ppm?: number | null
          treatment_vendor?: string | null
          updated_at?: string | null
          water_loop: string
          within_spec?: boolean | null
        }
        Update: {
          alkalinity_ppm?: number | null
          annual_pm_id?: string
          bacteria_count_cfu_ml?: number | null
          biocide_residual_ppm?: number | null
          chlorides_ppm?: number | null
          conductivity_umhos?: number | null
          copper_ppm?: number | null
          created_at?: string | null
          cycles_of_concentration?: number | null
          hardness_ppm_caco3?: number | null
          id?: string
          inhibitor_residual_ppm?: number | null
          iron_ppm?: number | null
          langelier_saturation_index?: number | null
          legionella_cfu_l?: number | null
          legionella_detected?: boolean | null
          notes?: string | null
          ph?: number | null
          risk_level?: string | null
          ryznar_stability_index?: number | null
          sample_date?: string | null
          sample_location?: string | null
          silica_ppm?: number | null
          sulfates_ppm?: number | null
          total_dissolved_solids_ppm?: number | null
          treatment_vendor?: string | null
          updated_at?: string | null
          water_loop?: string
          within_spec?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "chiller_water_quality_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_water_quality_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      chiller_water_side_inspection: {
        Row: {
          air_separator_functional: boolean | null
          annual_pm_id: string
          created_at: string | null
          delta_t_f: number | null
          design_delta_t_f: number | null
          design_flow_gpm: number | null
          design_pressure_drop_psig: number | null
          entering_water_temp_f: number | null
          expansion_tank_level_pct: number | null
          flow_rate_gpm: number | null
          flow_variance_pct: number | null
          glycol_concentration_pct: number | null
          id: string
          isolation_valves_condition: string | null
          leaving_water_temp_f: number | null
          notes: string | null
          pressure_drop_psig: number | null
          pump_discharge_pressure_psig: number | null
          pump_suction_pressure_psig: number | null
          risk_level: string | null
          strainer_cleaned: boolean | null
          strainer_dp_psig: number | null
          updated_at: string | null
          valve_operation_checked: boolean | null
          water_loop: string
        }
        ComputedFields: never
        Insert: {
          air_separator_functional?: boolean | null
          annual_pm_id: string
          created_at?: string | null
          delta_t_f?: number | null
          design_delta_t_f?: number | null
          design_flow_gpm?: number | null
          design_pressure_drop_psig?: number | null
          entering_water_temp_f?: number | null
          expansion_tank_level_pct?: number | null
          flow_rate_gpm?: number | null
          flow_variance_pct?: number | null
          glycol_concentration_pct?: number | null
          id?: string
          isolation_valves_condition?: string | null
          leaving_water_temp_f?: number | null
          notes?: string | null
          pressure_drop_psig?: number | null
          pump_discharge_pressure_psig?: number | null
          pump_suction_pressure_psig?: number | null
          risk_level?: string | null
          strainer_cleaned?: boolean | null
          strainer_dp_psig?: number | null
          updated_at?: string | null
          valve_operation_checked?: boolean | null
          water_loop: string
        }
        Update: {
          air_separator_functional?: boolean | null
          annual_pm_id?: string
          created_at?: string | null
          delta_t_f?: number | null
          design_delta_t_f?: number | null
          design_flow_gpm?: number | null
          design_pressure_drop_psig?: number | null
          entering_water_temp_f?: number | null
          expansion_tank_level_pct?: number | null
          flow_rate_gpm?: number | null
          flow_variance_pct?: number | null
          glycol_concentration_pct?: number | null
          id?: string
          isolation_valves_condition?: string | null
          leaving_water_temp_f?: number | null
          notes?: string | null
          pressure_drop_psig?: number | null
          pump_discharge_pressure_psig?: number | null
          pump_suction_pressure_psig?: number | null
          risk_level?: string | null
          strainer_cleaned?: boolean | null
          strainer_dp_psig?: number | null
          updated_at?: string | null
          valve_operation_checked?: boolean | null
          water_loop?: string
        }
        Relationships: [
          {
            foreignKeyName: "chiller_water_side_inspection_annual_pm_id_fkey"
            columns: ["annual_pm_id"]
            isOneToOne: false
            referencedRelation: "annual_chiller_pm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chiller_water_side_inspection_risk_level_fkey"
            columns: ["risk_level"]
            isOneToOne: false
            referencedRelation: "chiller_ref_risk_levels"
            referencedColumns: ["code"]
          },
        ]
      }
      companies: {
        Row: {
          address: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          id: string
          is_trial: boolean | null
          logo_url: string | null
          name: string
          trial_created_at: string | null
          trial_expires_at: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          is_trial?: boolean | null
          logo_url?: string | null
          name: string
          trial_created_at?: string | null
          trial_expires_at?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          is_trial?: boolean | null
          logo_url?: string | null
          name?: string
          trial_created_at?: string | null
          trial_expires_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      company_users: {
        Row: {
          company_id: string
          created_at: string | null
          id: string
          is_admin: boolean
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          id?: string
          is_admin?: boolean
          role?: string
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string | null
          id?: string
          is_admin?: boolean
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_users_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      condenser_maintenance: {
        Row: {
          approach_temperature: number | null
          chemicals_used: string[] | null
          cleaning_method: string | null
          coil_condition_after: string | null
          coil_condition_before: string | null
          created_at: string | null
          efficiency_improvement_percent: number | null
          equipment_id: string
          id: string
          next_service_date: string | null
          notes: string | null
          service_cost: number | null
          service_date: string
          service_type: string
          technician_name: string | null
          updated_at: string | null
          water_flow_rate_gpm: number | null
          water_temperature_in: number | null
          water_temperature_out: number | null
        }
        ComputedFields: never
        Insert: {
          approach_temperature?: number | null
          chemicals_used?: string[] | null
          cleaning_method?: string | null
          coil_condition_after?: string | null
          coil_condition_before?: string | null
          created_at?: string | null
          efficiency_improvement_percent?: number | null
          equipment_id: string
          id?: string
          next_service_date?: string | null
          notes?: string | null
          service_cost?: number | null
          service_date: string
          service_type: string
          technician_name?: string | null
          updated_at?: string | null
          water_flow_rate_gpm?: number | null
          water_temperature_in?: number | null
          water_temperature_out?: number | null
        }
        Update: {
          approach_temperature?: number | null
          chemicals_used?: string[] | null
          cleaning_method?: string | null
          coil_condition_after?: string | null
          coil_condition_before?: string | null
          created_at?: string | null
          efficiency_improvement_percent?: number | null
          equipment_id?: string
          id?: string
          next_service_date?: string | null
          notes?: string | null
          service_cost?: number | null
          service_date?: string
          service_type?: string
          technician_name?: string | null
          updated_at?: string | null
          water_flow_rate_gpm?: number | null
          water_temperature_in?: number | null
          water_temperature_out?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "condenser_maintenance_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          company: string | null
          created_at: string
          created_by: string | null
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          notes: string | null
          organization_id: string | null
          phone_number: string
          tags: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          organization_id?: string | null
          phone_number: string
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          organization_id?: string | null
          phone_number?: string
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
          requested_at: string
          role: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          phone?: string | null
          requested_at?: string
          role?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          requested_at?: string
          role?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      equipment: {
        Row: {
          company_id: string | null
          condition_rating: number | null
          created_at: string | null
          expected_life_years: number | null
          id: string
          installation_date: string | null
          lastMaintenance: string | null
          location: string
          model: string | null
          name: string
          nextMaintenance: string | null
          serial_number: string | null
          status: string | null
          type: string | null
          updated_at: string | null
          is_chiller_asset: boolean | null
        }
        ComputedFields: "is_chiller_asset"
        Insert: {
          company_id?: string | null
          condition_rating?: number | null
          created_at?: string | null
          expected_life_years?: number | null
          id?: string
          installation_date?: string | null
          lastMaintenance?: string | null
          location: string
          model?: string | null
          name: string
          nextMaintenance?: string | null
          serial_number?: string | null
          status?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          company_id?: string | null
          condition_rating?: number | null
          created_at?: string | null
          expected_life_years?: number | null
          id?: string
          installation_date?: string | null
          lastMaintenance?: string | null
          location?: string
          model?: string | null
          name?: string
          nextMaintenance?: string | null
          serial_number?: string | null
          status?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_equipment_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_live_points: {
        Row: {
          created_at: string
          equipment_id: string
          id: string
          last_updated: string
          points: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          equipment_id: string
          id?: string
          last_updated?: string
          points?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          equipment_id?: string
          id?: string
          last_updated?: string
          points?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "equipment_live_points_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: true
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_thresholds: {
        Row: {
          created_at: string
          critical_threshold: number
          equipment_id: string
          id: string
          sensor_type: string
          unit: string
          updated_at: string
          warning_threshold: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical_threshold: number
          equipment_id: string
          id?: string
          sensor_type: string
          unit: string
          updated_at?: string
          warning_threshold: number
        }
        Update: {
          created_at?: string
          critical_threshold?: number
          equipment_id?: string
          id?: string
          sensor_type?: string
          unit?: string
          updated_at?: string
          warning_threshold?: number
        }
        Relationships: []
      }
      extracted_readings_staging: {
        Row: {
          batch_id: string | null
          confidence: number | null
          created_at: string
          equipment_id: string | null
          extracted_at: string
          id: string
          image_filename: string
          image_id: string
          is_saved: boolean | null
          location_on_image: string | null
          sensor_type: string
          unit: string
          value: number
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          confidence?: number | null
          created_at?: string
          equipment_id?: string | null
          extracted_at?: string
          id?: string
          image_filename: string
          image_id: string
          is_saved?: boolean | null
          location_on_image?: string | null
          sensor_type: string
          unit: string
          value: number
        }
        Update: {
          batch_id?: string | null
          confidence?: number | null
          created_at?: string
          equipment_id?: string | null
          extracted_at?: string
          id?: string
          image_filename?: string
          image_id?: string
          is_saved?: boolean | null
          location_on_image?: string | null
          sensor_type?: string
          unit?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "extracted_readings_staging_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "image_analysis_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      failed_login_attempts: {
        Row: {
          attempt_count: number | null
          created_at: string
          email: string | null
          id: string
          ip_address: unknown
          last_attempt: string
          locked_until: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number | null
          created_at?: string
          email?: string | null
          id?: string
          ip_address?: unknown
          last_attempt?: string
          locked_until?: string | null
          user_agent?: string | null
        }
        Update: {
          attempt_count?: number | null
          created_at?: string
          email?: string | null
          id?: string
          ip_address?: unknown
          last_attempt?: string
          locked_until?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      filter_changes: {
        Row: {
          created_at: string
          due_date: string
          equipment_id: string
          filter_condition: string | null
          filter_size: string
          filter_type: string
          id: string
          installation_date: string
          location_id: string | null
          notes: string | null
          status: Database["public"]["Enums"]["filter_change_status"]
          technician_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_date: string
          equipment_id: string
          filter_condition?: string | null
          filter_size: string
          filter_type: string
          id?: string
          installation_date?: string
          location_id?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["filter_change_status"]
          technician_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_date?: string
          equipment_id?: string
          filter_condition?: string | null
          filter_size?: string
          filter_type?: string
          id?: string
          installation_date?: string
          location_id?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["filter_change_status"]
          technician_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "filter_changes_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "filter_changes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "filter_changes_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      greetings: {
        Row: {
          audio_url: string | null
          created_at: string
          greeting_type: string | null
          id: string
          is_active: boolean | null
          name: string
          text_content: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          created_at?: string
          greeting_type?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          text_content?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          audio_url?: string | null
          created_at?: string
          greeting_type?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          text_content?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "greetings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_registrations: {
        Row: {
          address: string | null
          arrival_date: string | null
          card_last4: string | null
          city: string | null
          confirmation_number: string
          country: string | null
          created_at: string
          departure_date: string | null
          form_json: Json | null
          guest_email: string | null
          guest_first_name: string | null
          guest_last_name: string | null
          guest_phone: string | null
          guests: number | null
          id: string
          liability_agreement: boolean | null
          non_smoking_initials: string | null
          payment_method: string | null
          pdf_path: string | null
          pet_policy_initials: string | null
          postal: string | null
          room_number: string | null
          room_type: string | null
          signature_path: string | null
          state: string | null
          updated_at: string
          vehicle_make: string | null
          vehicle_model: string | null
          vehicle_plate: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          arrival_date?: string | null
          card_last4?: string | null
          city?: string | null
          confirmation_number: string
          country?: string | null
          created_at?: string
          departure_date?: string | null
          form_json?: Json | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_phone?: string | null
          guests?: number | null
          id?: string
          liability_agreement?: boolean | null
          non_smoking_initials?: string | null
          payment_method?: string | null
          pdf_path?: string | null
          pet_policy_initials?: string | null
          postal?: string | null
          room_number?: string | null
          room_type?: string | null
          signature_path?: string | null
          state?: string | null
          updated_at?: string
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_plate?: string | null
        }
        Update: {
          address?: string | null
          arrival_date?: string | null
          card_last4?: string | null
          city?: string | null
          confirmation_number?: string
          country?: string | null
          created_at?: string
          departure_date?: string | null
          form_json?: Json | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_phone?: string | null
          guests?: number | null
          id?: string
          liability_agreement?: boolean | null
          non_smoking_initials?: string | null
          payment_method?: string | null
          pdf_path?: string | null
          pet_policy_initials?: string | null
          postal?: string | null
          room_number?: string | null
          room_type?: string | null
          signature_path?: string | null
          state?: string | null
          updated_at?: string
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_plate?: string | null
        }
        Relationships: []
      }
      hvac_diag_messages: {
        Row: {
          body: NonNullable<Json>
          created_at: string
          id: string
          sender: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          body?: NonNullable<Json>
          created_at?: string
          id?: string
          sender: string
          session_id: string
        }
        Update: {
          body?: NonNullable<Json>
          created_at?: string
          id?: string
          sender?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hvac_diag_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "hvac_diag_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      hvac_diag_sessions: {
        Row: {
          created_at: string
          ended_at: string | null
          equipment_id: string | null
          id: string
          resolved: boolean
          started_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          equipment_id?: string | null
          id?: string
          resolved?: boolean
          started_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          equipment_id?: string | null
          id?: string
          resolved?: boolean
          started_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hvac_diag_sessions_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      hvac_diagnostic_sessions: {
        Row: {
          analyst_notes: string | null
          confidence_score: number | null
          cost_analysis: Json | null
          created_at: string | null
          created_by: string | null
          critical_findings: string[] | null
          data_sources_used: string[] | null
          diagnostic_type: string
          equipment_id: string
          estimated_remaining_life_months: number | null
          id: string
          maintenance_priority: string | null
          overall_health_score: number | null
          recommendations: string[] | null
          session_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          analyst_notes?: string | null
          confidence_score?: number | null
          cost_analysis?: Json | null
          created_at?: string | null
          created_by?: string | null
          critical_findings?: string[] | null
          data_sources_used?: string[] | null
          diagnostic_type: string
          equipment_id: string
          estimated_remaining_life_months?: number | null
          id?: string
          maintenance_priority?: string | null
          overall_health_score?: number | null
          recommendations?: string[] | null
          session_date?: string | null
          updated_at?: string | null
        }
        Update: {
          analyst_notes?: string | null
          confidence_score?: number | null
          cost_analysis?: Json | null
          created_at?: string | null
          created_by?: string | null
          critical_findings?: string[] | null
          data_sources_used?: string[] | null
          diagnostic_type?: string
          equipment_id?: string
          estimated_remaining_life_months?: number | null
          id?: string
          maintenance_priority?: string | null
          overall_health_score?: number | null
          recommendations?: string[] | null
          session_date?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hvac_diagnostic_sessions_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      hvac_maintenance_checks: {
        Row: {
          air_filter_cleaned: boolean | null
          air_filter_status: string | null
          airflow_reading: number | null
          airflow_unit: string | null
          ambient_temperature: number | null
          bearings_lubricated: boolean | null
          belt_condition: string | null
          belts_inspected: boolean | null
          check_date: string | null
          chemical_treatment_status: string | null
          chiller_pressure_reading: number | null
          chiller_temperature_reading: number | null
          city_conductivity_us_cm: number | null
          cleanliness_level: string | null
          coils_cleaned: boolean | null
          coils_condition: string | null
          company_id: string | null
          compressor_condition: string | null
          compressor_discharge_pressure: number | null
          compressor_discharge_temp: number | null
          compressor_oil_pressure: number | null
          compressor_oil_temp: number | null
          compressor_subcooling: number | null
          compressor_suction_pressure: number | null
          compressor_suction_temp: number | null
          compressor_superheat: number | null
          compressor_vibration: string | null
          condenser_approach_temp: number | null
          condenser_condition: string | null
          condenser_entering_water_temp: number | null
          condenser_flow_rate: number | null
          condenser_leaving_water_temp: number | null
          condenser_pressure_drop: number | null
          control_panel_condition: string | null
          control_system_status: string | null
          cooling_capacity_tons: number | null
          corrective_actions: string | null
          created_at: string | null
          dampers_operation: string | null
          door_operation: string | null
          drain_pan_status: string | null
          drainage_system_status: string | null
          drift_eliminators_condition: string | null
          efficiency_cop: number | null
          electrical_connections_condition: string | null
          elevator_lighting: string | null
          elevator_notes: string | null
          elevator_operation: string | null
          emergency_phone: string | null
          emergency_shutdown_status: string | null
          energy_consumption_kwh: number | null
          equipment_id: string | null
          equipment_type: string | null
          evaporator_approach_temp: number | null
          evaporator_condition: string | null
          evaporator_entering_water_temp: number | null
          evaporator_flow_rate: number | null
          evaporator_leaving_water_temp: number | null
          evaporator_pressure_drop: number | null
          fan_assembly_status: string | null
          fan_bearings_lubricated: boolean | null
          fan_belt_condition: string | null
          fan_noise_level: string | null
          fill_media_condition: string | null
          filters_replaced: boolean | null
          floor_condition: string | null
          follow_up_required: boolean | null
          general_inspection: string | null
          hand_dryer_status: string | null
          heating_capacity_btuh: number | null
          humidity_level: number | null
          id: string
          images: string[] | null
          inspection_notes: string | null
          labor_cost: number | null
          location_id: string | null
          maintenance_duration_minutes: number | null
          maintenance_frequency: string | null
          maintenance_recommendations: string | null
          motor_amperage_rla: number | null
          motor_condition: string | null
          motor_lubrication_status: string | null
          motor_temperature: number | null
          motor_vibration: number | null
          motor_voltage_phase1: number | null
          motor_voltage_phase2: number | null
          motor_voltage_phase3: number | null
          next_inspection_date: string | null
          notes: string | null
          oil_level_status: string | null
          operating_hours: number | null
          parts_cost: number | null
          parts_used: Json | null
          pump_seals_condition: string | null
          reading_mode: string | null
          refrigerant_checked: boolean | null
          refrigerant_level: string | null
          restroom_notes: string | null
          safety_features_status: string | null
          safety_switches_status: string | null
          seasonal_preparation_status: string | null
          sensor_status: string | null
          sensors_operation: string | null
          sink_status: string | null
          soap_supply: string | null
          status: Database["public"]["Enums"]["maintenance_check_status"] | null
          strainer_status: string | null
          sump_basin_condition: string | null
          system_efficiency_rating: number | null
          technician_id: string | null
          toilet_paper_supply: string | null
          toilet_status: string | null
          tower_conductivity_us_cm: number | null
          troubleshooting_notes: string | null
          unusual_noise: boolean | null
          unusual_noise_description: string | null
          unusual_noise_elevator: boolean | null
          updated_at: string | null
          urinal_status: string | null
          vibration_description: string | null
          vibration_elevator: boolean | null
          vibration_monitoring: string | null
          vibration_observed: boolean | null
          water_conductivity: number | null
          water_ph_level: number | null
          water_system_status: string | null
        }
        ComputedFields: never
        Insert: {
          air_filter_cleaned?: boolean | null
          air_filter_status?: string | null
          airflow_reading?: number | null
          airflow_unit?: string | null
          ambient_temperature?: number | null
          bearings_lubricated?: boolean | null
          belt_condition?: string | null
          belts_inspected?: boolean | null
          check_date?: string | null
          chemical_treatment_status?: string | null
          chiller_pressure_reading?: number | null
          chiller_temperature_reading?: number | null
          city_conductivity_us_cm?: number | null
          cleanliness_level?: string | null
          coils_cleaned?: boolean | null
          coils_condition?: string | null
          company_id?: string | null
          compressor_condition?: string | null
          compressor_discharge_pressure?: number | null
          compressor_discharge_temp?: number | null
          compressor_oil_pressure?: number | null
          compressor_oil_temp?: number | null
          compressor_subcooling?: number | null
          compressor_suction_pressure?: number | null
          compressor_suction_temp?: number | null
          compressor_superheat?: number | null
          compressor_vibration?: string | null
          condenser_approach_temp?: number | null
          condenser_condition?: string | null
          condenser_entering_water_temp?: number | null
          condenser_flow_rate?: number | null
          condenser_leaving_water_temp?: number | null
          condenser_pressure_drop?: number | null
          control_panel_condition?: string | null
          control_system_status?: string | null
          cooling_capacity_tons?: number | null
          corrective_actions?: string | null
          created_at?: string | null
          dampers_operation?: string | null
          door_operation?: string | null
          drain_pan_status?: string | null
          drainage_system_status?: string | null
          drift_eliminators_condition?: string | null
          efficiency_cop?: number | null
          electrical_connections_condition?: string | null
          elevator_lighting?: string | null
          elevator_notes?: string | null
          elevator_operation?: string | null
          emergency_phone?: string | null
          emergency_shutdown_status?: string | null
          energy_consumption_kwh?: number | null
          equipment_id?: string | null
          equipment_type?: string | null
          evaporator_approach_temp?: number | null
          evaporator_condition?: string | null
          evaporator_entering_water_temp?: number | null
          evaporator_flow_rate?: number | null
          evaporator_leaving_water_temp?: number | null
          evaporator_pressure_drop?: number | null
          fan_assembly_status?: string | null
          fan_bearings_lubricated?: boolean | null
          fan_belt_condition?: string | null
          fan_noise_level?: string | null
          fill_media_condition?: string | null
          filters_replaced?: boolean | null
          floor_condition?: string | null
          follow_up_required?: boolean | null
          general_inspection?: string | null
          hand_dryer_status?: string | null
          heating_capacity_btuh?: number | null
          humidity_level?: number | null
          id?: string
          images?: string[] | null
          inspection_notes?: string | null
          labor_cost?: number | null
          location_id?: string | null
          maintenance_duration_minutes?: number | null
          maintenance_frequency?: string | null
          maintenance_recommendations?: string | null
          motor_amperage_rla?: number | null
          motor_condition?: string | null
          motor_lubrication_status?: string | null
          motor_temperature?: number | null
          motor_vibration?: number | null
          motor_voltage_phase1?: number | null
          motor_voltage_phase2?: number | null
          motor_voltage_phase3?: number | null
          next_inspection_date?: string | null
          notes?: string | null
          oil_level_status?: string | null
          operating_hours?: number | null
          parts_cost?: number | null
          parts_used?: Json | null
          pump_seals_condition?: string | null
          reading_mode?: string | null
          refrigerant_checked?: boolean | null
          refrigerant_level?: string | null
          restroom_notes?: string | null
          safety_features_status?: string | null
          safety_switches_status?: string | null
          seasonal_preparation_status?: string | null
          sensor_status?: string | null
          sensors_operation?: string | null
          sink_status?: string | null
          soap_supply?: string | null
          status?:
            | Database["public"]["Enums"]["maintenance_check_status"]
            | null
          strainer_status?: string | null
          sump_basin_condition?: string | null
          system_efficiency_rating?: number | null
          technician_id?: string | null
          toilet_paper_supply?: string | null
          toilet_status?: string | null
          tower_conductivity_us_cm?: number | null
          troubleshooting_notes?: string | null
          unusual_noise?: boolean | null
          unusual_noise_description?: string | null
          unusual_noise_elevator?: boolean | null
          updated_at?: string | null
          urinal_status?: string | null
          vibration_description?: string | null
          vibration_elevator?: boolean | null
          vibration_monitoring?: string | null
          vibration_observed?: boolean | null
          water_conductivity?: number | null
          water_ph_level?: number | null
          water_system_status?: string | null
        }
        Update: {
          air_filter_cleaned?: boolean | null
          air_filter_status?: string | null
          airflow_reading?: number | null
          airflow_unit?: string | null
          ambient_temperature?: number | null
          bearings_lubricated?: boolean | null
          belt_condition?: string | null
          belts_inspected?: boolean | null
          check_date?: string | null
          chemical_treatment_status?: string | null
          chiller_pressure_reading?: number | null
          chiller_temperature_reading?: number | null
          city_conductivity_us_cm?: number | null
          cleanliness_level?: string | null
          coils_cleaned?: boolean | null
          coils_condition?: string | null
          company_id?: string | null
          compressor_condition?: string | null
          compressor_discharge_pressure?: number | null
          compressor_discharge_temp?: number | null
          compressor_oil_pressure?: number | null
          compressor_oil_temp?: number | null
          compressor_subcooling?: number | null
          compressor_suction_pressure?: number | null
          compressor_suction_temp?: number | null
          compressor_superheat?: number | null
          compressor_vibration?: string | null
          condenser_approach_temp?: number | null
          condenser_condition?: string | null
          condenser_entering_water_temp?: number | null
          condenser_flow_rate?: number | null
          condenser_leaving_water_temp?: number | null
          condenser_pressure_drop?: number | null
          control_panel_condition?: string | null
          control_system_status?: string | null
          cooling_capacity_tons?: number | null
          corrective_actions?: string | null
          created_at?: string | null
          dampers_operation?: string | null
          door_operation?: string | null
          drain_pan_status?: string | null
          drainage_system_status?: string | null
          drift_eliminators_condition?: string | null
          efficiency_cop?: number | null
          electrical_connections_condition?: string | null
          elevator_lighting?: string | null
          elevator_notes?: string | null
          elevator_operation?: string | null
          emergency_phone?: string | null
          emergency_shutdown_status?: string | null
          energy_consumption_kwh?: number | null
          equipment_id?: string | null
          equipment_type?: string | null
          evaporator_approach_temp?: number | null
          evaporator_condition?: string | null
          evaporator_entering_water_temp?: number | null
          evaporator_flow_rate?: number | null
          evaporator_leaving_water_temp?: number | null
          evaporator_pressure_drop?: number | null
          fan_assembly_status?: string | null
          fan_bearings_lubricated?: boolean | null
          fan_belt_condition?: string | null
          fan_noise_level?: string | null
          fill_media_condition?: string | null
          filters_replaced?: boolean | null
          floor_condition?: string | null
          follow_up_required?: boolean | null
          general_inspection?: string | null
          hand_dryer_status?: string | null
          heating_capacity_btuh?: number | null
          humidity_level?: number | null
          id?: string
          images?: string[] | null
          inspection_notes?: string | null
          labor_cost?: number | null
          location_id?: string | null
          maintenance_duration_minutes?: number | null
          maintenance_frequency?: string | null
          maintenance_recommendations?: string | null
          motor_amperage_rla?: number | null
          motor_condition?: string | null
          motor_lubrication_status?: string | null
          motor_temperature?: number | null
          motor_vibration?: number | null
          motor_voltage_phase1?: number | null
          motor_voltage_phase2?: number | null
          motor_voltage_phase3?: number | null
          next_inspection_date?: string | null
          notes?: string | null
          oil_level_status?: string | null
          operating_hours?: number | null
          parts_cost?: number | null
          parts_used?: Json | null
          pump_seals_condition?: string | null
          reading_mode?: string | null
          refrigerant_checked?: boolean | null
          refrigerant_level?: string | null
          restroom_notes?: string | null
          safety_features_status?: string | null
          safety_switches_status?: string | null
          seasonal_preparation_status?: string | null
          sensor_status?: string | null
          sensors_operation?: string | null
          sink_status?: string | null
          soap_supply?: string | null
          status?:
            | Database["public"]["Enums"]["maintenance_check_status"]
            | null
          strainer_status?: string | null
          sump_basin_condition?: string | null
          system_efficiency_rating?: number | null
          technician_id?: string | null
          toilet_paper_supply?: string | null
          toilet_status?: string | null
          tower_conductivity_us_cm?: number | null
          troubleshooting_notes?: string | null
          unusual_noise?: boolean | null
          unusual_noise_description?: string | null
          unusual_noise_elevator?: boolean | null
          updated_at?: string | null
          urinal_status?: string | null
          vibration_description?: string | null
          vibration_elevator?: boolean | null
          vibration_monitoring?: string | null
          vibration_observed?: boolean | null
          water_conductivity?: number | null
          water_ph_level?: number | null
          water_system_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_maintenance_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_maintenance_equipment"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_maintenance_location"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_maintenance_technician"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hvac_maintenance_checks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hvac_maintenance_checks_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hvac_maintenance_checks_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      image_analysis_batches: {
        Row: {
          batch_name: string
          company_id: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          equipment_id: string | null
          equipment_name: string | null
          equipment_type: string | null
          id: string
          metadata: Json | null
          processed_images: number
          status: string
          total_images: number
          total_readings: number
        }
        ComputedFields: never
        Insert: {
          batch_name: string
          company_id: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          equipment_id?: string | null
          equipment_name?: string | null
          equipment_type?: string | null
          id?: string
          metadata?: Json | null
          processed_images?: number
          status?: string
          total_images?: number
          total_readings?: number
        }
        Update: {
          batch_name?: string
          company_id?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          equipment_id?: string | null
          equipment_name?: string | null
          equipment_type?: string | null
          id?: string
          metadata?: Json | null
          processed_images?: number
          status?: string
          total_images?: number
          total_readings?: number
        }
        Relationships: [
          {
            foreignKeyName: "image_analysis_batches_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          company_id: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string | null
          store_number: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string | null
          store_number: string
          updated_at?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string | null
          store_number?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_location_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "locations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_documents: {
        Row: {
          category: string
          comments: string | null
          company_id: string | null
          equipment_id: string | null
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          maintenance_check_id: string | null
          project_id: string | null
          tags: string[] | null
          uploaded_at: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          comments?: string | null
          company_id?: string | null
          equipment_id?: string | null
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id?: string
          maintenance_check_id?: string | null
          project_id?: string | null
          tags?: string[] | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          category?: string
          comments?: string | null
          company_id?: string | null
          equipment_id?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          id?: string
          maintenance_check_id?: string | null
          project_id?: string | null
          tags?: string[] | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_documents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_documents_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_documents_maintenance_check_id_fkey"
            columns: ["maintenance_check_id"]
            isOneToOne: false
            referencedRelation: "hvac_maintenance_checks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      manual_maintenance_logs: {
        Row: {
          cost_usd: number | null
          created_at: string | null
          description: string
          equipment_id: string
          follow_up_date: string | null
          follow_up_required: boolean | null
          id: string
          labor_hours: number | null
          log_date: string
          maintenance_type: string
          parts_replaced: string[] | null
          severity: string | null
          technician_name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number | null
          created_at?: string | null
          description: string
          equipment_id: string
          follow_up_date?: string | null
          follow_up_required?: boolean | null
          id?: string
          labor_hours?: number | null
          log_date: string
          maintenance_type: string
          parts_replaced?: string[] | null
          severity?: string | null
          technician_name?: string | null
          updated_at?: string | null
        }
        Update: {
          cost_usd?: number | null
          created_at?: string | null
          description?: string
          equipment_id?: string
          follow_up_date?: string | null
          follow_up_required?: boolean | null
          id?: string
          labor_hours?: number | null
          log_date?: string
          maintenance_type?: string
          parts_replaced?: string[] | null
          severity?: string | null
          technician_name?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manual_maintenance_logs_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      message_threads: {
        Row: {
          created_at: string
          id: string
          last_message_at: string | null
          name: string | null
          organization_id: string | null
          participants: string[] | null
          phone_number_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          name?: string | null
          organization_id?: string | null
          participants?: string[] | null
          phone_number_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          name?: string | null
          organization_id?: string | null
          participants?: string[] | null
          phone_number_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_threads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_threads_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          metadata: Json | null
          read_at: string | null
          title: string
          type: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          read_at?: string | null
          title: string
          type?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          read_at?: string | null
          title?: string
          type?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          max_users: number | null
          name: string
          plan_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_users?: number | null
          name: string
          plan_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          max_users?: number | null
          name?: string
          plan_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      password_reset_notifications: {
        Row: {
          admin_id: string
          admin_notes: string | null
          created_at: string
          custom_email_sent_at: string | null
          id: string
          status: string
          supabase_reset_initiated_at: string | null
          tracking_token: string
          updated_at: string
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          admin_notes?: string | null
          created_at?: string
          custom_email_sent_at?: string | null
          id?: string
          status?: string
          supabase_reset_initiated_at?: string | null
          tracking_token: string
          updated_at?: string
          user_email: string
          user_id: string
        }
        Update: {
          admin_id?: string
          admin_notes?: string | null
          created_at?: string
          custom_email_sent_at?: string | null
          id?: string
          status?: string
          supabase_reset_initiated_at?: string | null
          tracking_token?: string
          updated_at?: string
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      password_reset_requests: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          ip_address: unknown
          is_used: boolean | null
          reset_token: string
          used_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          ip_address?: unknown
          is_used?: boolean | null
          reset_token: string
          used_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          ip_address?: unknown
          is_used?: boolean | null
          reset_token?: string
          used_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      performance_metrics: {
        Row: {
          api_endpoint: string | null
          created_at: string | null
          error_message: string | null
          error_occurred: boolean | null
          id: string
          load_time_ms: number | null
          metric_type: string
          page_route: string | null
          response_time_ms: number | null
          session_id: string | null
          timestamp_utc: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          api_endpoint?: string | null
          created_at?: string | null
          error_message?: string | null
          error_occurred?: boolean | null
          id?: string
          load_time_ms?: number | null
          metric_type: string
          page_route?: string | null
          response_time_ms?: number | null
          session_id?: string | null
          timestamp_utc?: string | null
          user_id?: string | null
        }
        Update: {
          api_endpoint?: string | null
          created_at?: string | null
          error_message?: string | null
          error_occurred?: boolean | null
          id?: string
          load_time_ms?: number | null
          metric_type?: string
          page_route?: string | null
          response_time_ms?: number | null
          session_id?: string | null
          timestamp_utc?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      phone_numbers: {
        Row: {
          area_code: string | null
          country_code: string | null
          created_at: string
          id: string
          is_active: boolean | null
          is_primary: boolean | null
          number_type: Database["public"]["Enums"]["phone_number_type"]
          organization_id: string | null
          phone_number: string
          provider_sid: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area_code?: string | null
          country_code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          is_primary?: boolean | null
          number_type: Database["public"]["Enums"]["phone_number_type"]
          organization_id?: string | null
          phone_number: string
          provider_sid?: string | null
          updated_at?: string
        }
        Update: {
          area_code?: string | null
          country_code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          is_primary?: boolean | null
          number_type?: Database["public"]["Enums"]["phone_number_type"]
          organization_id?: string | null
          phone_number?: string
          provider_sid?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "phone_numbers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      phone_users: {
        Row: {
          created_at: string
          email: string
          extension: string | null
          first_name: string | null
          id: string
          is_active: boolean | null
          last_name: string | null
          organization_id: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          extension?: string | null
          first_name?: string | null
          id?: string
          is_active?: boolean | null
          last_name?: string | null
          organization_id?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          extension?: string | null
          first_name?: string | null
          id?: string
          is_active?: boolean | null
          last_name?: string | null
          organization_id?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "phone_users_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      predictive_alerts: {
        Row: {
          asset_id: string
          confidence_score: number | null
          created_at: string
          data_quality: Json | null
          degradation_analysis: Json | null
          finding: string
          id: string
          maintenance_windows: Json | null
          performance_trends: Json | null
          predictive_timeline: Json | null
          recommendation: string
          resolved_at: string | null
          risk_level: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          confidence_score?: number | null
          created_at?: string
          data_quality?: Json | null
          degradation_analysis?: Json | null
          finding: string
          id?: string
          maintenance_windows?: Json | null
          performance_trends?: Json | null
          predictive_timeline?: Json | null
          recommendation: string
          resolved_at?: string | null
          risk_level: string
          work_order_id?: string | null
        }
        Update: {
          asset_id?: string
          confidence_score?: number | null
          created_at?: string
          data_quality?: Json | null
          degradation_analysis?: Json | null
          finding?: string
          id?: string
          maintenance_windows?: Json | null
          performance_trends?: Json | null
          predictive_timeline?: Json | null
          recommendation?: string
          resolved_at?: string | null
          risk_level?: string
          work_order_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          company_id: string | null
          createdat: string | null
          description: string | null
          enddate: string | null
          id: string
          location: string | null
          name: string
          priority: string
          startdate: string | null
          status: string
          updatedat: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          createdat?: string | null
          description?: string | null
          enddate?: string | null
          id?: string
          location?: string | null
          name: string
          priority: string
          startdate?: string | null
          status: string
          updatedat?: string | null
        }
        Update: {
          company_id?: string | null
          createdat?: string | null
          description?: string | null
          enddate?: string | null
          id?: string
          location?: string | null
          name?: string
          priority?: string
          startdate?: string | null
          status?: string
          updatedat?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_configs: {
        Row: {
          config_name: string
          cost_per_day_usd: number
          cost_per_session_usd: number
          created_at: string
          id: string
          is_active: boolean
          messages_per_day: number
          messages_per_session: number
          progressive_throttle: boolean
          throttle_delay_ms: number
          tokens_per_day: number
          tokens_per_session: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_name: string
          cost_per_day_usd?: number
          cost_per_session_usd?: number
          created_at?: string
          id?: string
          is_active?: boolean
          messages_per_day?: number
          messages_per_session?: number
          progressive_throttle?: boolean
          throttle_delay_ms?: number
          tokens_per_day?: number
          tokens_per_session?: number
          updated_at?: string
        }
        Update: {
          config_name?: string
          cost_per_day_usd?: number
          cost_per_session_usd?: number
          created_at?: string
          id?: string
          is_active?: boolean
          messages_per_day?: number
          messages_per_session?: number
          progressive_throttle?: boolean
          throttle_delay_ms?: number
          tokens_per_day?: number
          tokens_per_session?: number
          updated_at?: string
        }
        Relationships: []
      }
      rate_limit_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          custom_cost_limit: number | null
          custom_message_limit: number | null
          custom_token_limit: number | null
          expires_at: string | null
          id: string
          identifier: string
          identifier_type: string
          is_active: boolean
          override_type: string
          reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          custom_cost_limit?: number | null
          custom_message_limit?: number | null
          custom_token_limit?: number | null
          expires_at?: string | null
          id?: string
          identifier: string
          identifier_type?: string
          is_active?: boolean
          override_type?: string
          reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          custom_cost_limit?: number | null
          custom_message_limit?: number | null
          custom_token_limit?: number | null
          expires_at?: string | null
          id?: string
          identifier?: string
          identifier_type?: string
          is_active?: boolean
          override_type?: string
          reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      refactoring_rules: {
        Row: {
          created_at: string | null
          description: string | null
          file_pattern: string | null
          id: string
          is_active: boolean | null
          name: string
          pattern: string
          replacement: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          file_pattern?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          pattern: string
          replacement: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          file_pattern?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          pattern?: string
          replacement?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      refrigerant_reports: {
        Row: {
          certification_number: string | null
          charge_amount_lbs: number | null
          created_at: string | null
          equipment_id: string
          id: string
          leak_locations: string[] | null
          leak_severity: string | null
          leak_test_passed: boolean
          next_test_date: string | null
          pressure_high_side: number | null
          pressure_low_side: number | null
          refrigerant_type: string
          report_date: string
          subcooling_temp: number | null
          superheat_temp: number | null
          technician_name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          certification_number?: string | null
          charge_amount_lbs?: number | null
          created_at?: string | null
          equipment_id: string
          id?: string
          leak_locations?: string[] | null
          leak_severity?: string | null
          leak_test_passed: boolean
          next_test_date?: string | null
          pressure_high_side?: number | null
          pressure_low_side?: number | null
          refrigerant_type: string
          report_date: string
          subcooling_temp?: number | null
          superheat_temp?: number | null
          technician_name?: string | null
          updated_at?: string | null
        }
        Update: {
          certification_number?: string | null
          charge_amount_lbs?: number | null
          created_at?: string | null
          equipment_id?: string
          id?: string
          leak_locations?: string[] | null
          leak_severity?: string | null
          leak_test_passed?: boolean
          next_test_date?: string | null
          pressure_high_side?: number | null
          pressure_low_side?: number | null
          refrigerant_type?: string
          report_date?: string
          subcooling_temp?: number | null
          superheat_temp?: number | null
          technician_name?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refrigerant_reports_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      registration_documents: {
        Row: {
          created_at: string
          file_size: number | null
          id: string
          registration_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_size?: number | null
          id?: string
          registration_id: string
          storage_path: string
        }
        Update: {
          created_at?: string
          file_size?: number | null
          id?: string
          registration_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "registration_documents_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "hotel_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      registration_signatures: {
        Row: {
          created_at: string
          id: string
          registration_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          registration_id: string
          storage_path: string
        }
        Update: {
          created_at?: string
          id?: string
          registration_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "registration_signatures_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "hotel_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      sensor_readings: {
        Row: {
          created_at: string
          equipment_id: string
          id: string
          reading_mode: string | null
          sensor_type: string
          source: string | null
          timestamp_utc: string
          unit: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          equipment_id: string
          id?: string
          reading_mode?: string | null
          sensor_type: string
          source?: string | null
          timestamp_utc?: string
          unit: string
          value: number
        }
        Update: {
          created_at?: string
          equipment_id?: string
          id?: string
          reading_mode?: string | null
          sensor_type?: string
          source?: string | null
          timestamp_utc?: string
          unit?: string
          value?: number
        }
        Relationships: []
      }
      sms_messages: {
        Row: {
          body: string | null
          created_at: string
          direction: Database["public"]["Enums"]["call_direction"]
          from_number: string
          id: string
          is_read: boolean | null
          media_urls: string[] | null
          message_sid: string | null
          organization_id: string | null
          phone_number_id: string | null
          status: Database["public"]["Enums"]["message_status"] | null
          thread_id: string | null
          to_number: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          direction: Database["public"]["Enums"]["call_direction"]
          from_number: string
          id?: string
          is_read?: boolean | null
          media_urls?: string[] | null
          message_sid?: string | null
          organization_id?: string | null
          phone_number_id?: string | null
          status?: Database["public"]["Enums"]["message_status"] | null
          thread_id?: string | null
          to_number: string
          user_id?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          direction?: Database["public"]["Enums"]["call_direction"]
          from_number?: string
          id?: string
          is_read?: boolean | null
          media_urls?: string[] | null
          message_sid?: string | null
          organization_id?: string | null
          phone_number_id?: string | null
          status?: Database["public"]["Enums"]["message_status"] | null
          thread_id?: string | null
          to_number?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sms_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sms_messages_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sms_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
        ]
      }
      technicians: {
        Row: {
          account_status: string | null
          company_id: string | null
          company_name: string | null
          createdAt: string | null
          email: string
          firstName: string
          id: string
          isAvailable: boolean | null
          lastName: string
          phone: string
          registration_date: string | null
          specialization: string
          status: string | null
          updatedAt: string | null
          user_id: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          account_status?: string | null
          company_id?: string | null
          company_name?: string | null
          createdAt?: string | null
          email: string
          firstName: string
          id?: string
          isAvailable?: boolean | null
          lastName: string
          phone: string
          registration_date?: string | null
          specialization: string
          status?: string | null
          updatedAt?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Update: {
          account_status?: string | null
          company_id?: string | null
          company_name?: string | null
          createdAt?: string | null
          email?: string
          firstName?: string
          id?: string
          isAvailable?: boolean | null
          lastName?: string
          phone?: string
          registration_date?: string | null
          specialization?: string
          status?: string | null
          updatedAt?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_technician_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "technicians_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_activities: {
        Row: {
          action_details: Json | null
          activity_type: string
          component_name: string | null
          created_at: string | null
          feature_name: string | null
          id: string
          page_route: string | null
          session_id: string | null
          timestamp_utc: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_details?: Json | null
          activity_type: string
          component_name?: string | null
          created_at?: string | null
          feature_name?: string | null
          id?: string
          page_route?: string | null
          session_id?: string | null
          timestamp_utc?: string | null
          user_id?: string | null
        }
        Update: {
          action_details?: Json | null
          activity_type?: string
          component_name?: string | null
          created_at?: string | null
          feature_name?: string | null
          id?: string
          page_route?: string | null
          session_id?: string | null
          timestamp_utc?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_engagement_metrics: {
        Row: {
          bounce_rate: number | null
          created_at: string | null
          date_recorded: string | null
          id: string
          last_active_at: string | null
          login_count: number | null
          most_used_features: string[] | null
          pages_per_session: number | null
          total_session_duration_minutes: number | null
          total_sessions: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bounce_rate?: number | null
          created_at?: string | null
          date_recorded?: string | null
          id?: string
          last_active_at?: string | null
          login_count?: number | null
          most_used_features?: string[] | null
          pages_per_session?: number | null
          total_session_duration_minutes?: number | null
          total_sessions?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          bounce_rate?: number | null
          created_at?: string | null
          date_recorded?: string | null
          id?: string
          last_active_at?: string | null
          login_count?: number | null
          most_used_features?: string[] | null
          pages_per_session?: number | null
          total_session_duration_minutes?: number | null
          total_sessions?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          actions_count: number | null
          created_at: string | null
          duration_seconds: number | null
          ended_at: string | null
          id: string
          ip_address: unknown
          pages_visited: number | null
          session_id: string
          started_at: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actions_count?: number | null
          created_at?: string | null
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          ip_address?: unknown
          pages_visited?: number | null
          session_id: string
          started_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          actions_count?: number | null
          created_at?: string | null
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          ip_address?: unknown
          pages_visited?: number | null
          session_id?: string
          started_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      vendors: {
        Row: {
          address: string | null
          company_id: string
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          insurance_expires_at: string | null
          is_preferred: boolean
          name: string
          notes: string | null
          rating: number | null
          service_categories: string[]
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          company_id: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          insurance_expires_at?: string | null
          is_preferred?: boolean
          name: string
          notes?: string | null
          rating?: number | null
          service_categories?: string[]
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          company_id?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          insurance_expires_at?: string | null
          is_preferred?: boolean
          name?: string
          notes?: string | null
          rating?: number | null
          service_categories?: string[]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      vibration_analysis: {
        Row: {
          alignment_status: string | null
          amplitude_mils: number | null
          analysis_date: string
          analyst_name: string | null
          bearing_condition: string | null
          created_at: string | null
          equipment_id: string
          frequency_hz: number | null
          id: string
          measurement_location: string
          motor_condition: string | null
          next_analysis_date: string | null
          overall_condition: string | null
          recommendations: string | null
          updated_at: string | null
          vibration_acceleration: number | null
          vibration_velocity: number | null
        }
        ComputedFields: never
        Insert: {
          alignment_status?: string | null
          amplitude_mils?: number | null
          analysis_date: string
          analyst_name?: string | null
          bearing_condition?: string | null
          created_at?: string | null
          equipment_id: string
          frequency_hz?: number | null
          id?: string
          measurement_location: string
          motor_condition?: string | null
          next_analysis_date?: string | null
          overall_condition?: string | null
          recommendations?: string | null
          updated_at?: string | null
          vibration_acceleration?: number | null
          vibration_velocity?: number | null
        }
        Update: {
          alignment_status?: string | null
          amplitude_mils?: number | null
          analysis_date?: string
          analyst_name?: string | null
          bearing_condition?: string | null
          created_at?: string | null
          equipment_id?: string
          frequency_hz?: number | null
          id?: string
          measurement_location?: string
          motor_condition?: string | null
          next_analysis_date?: string | null
          overall_condition?: string | null
          recommendations?: string | null
          updated_at?: string | null
          vibration_acceleration?: number | null
          vibration_velocity?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vibration_analysis_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      voicemails: {
        Row: {
          call_id: string | null
          created_at: string
          duration_seconds: number | null
          from_number: string
          id: string
          is_read: boolean | null
          organization_id: string | null
          phone_number_id: string | null
          recording_url: string | null
          transcription: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          call_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          from_number: string
          id?: string
          is_read?: boolean | null
          organization_id?: string | null
          phone_number_id?: string | null
          recording_url?: string | null
          transcription?: string | null
          user_id?: string | null
        }
        Update: {
          call_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          from_number?: string
          id?: string
          is_read?: boolean | null
          organization_id?: string | null
          phone_number_id?: string | null
          recording_url?: string | null
          transcription?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voicemails_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voicemails_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voicemails_phone_number_id_fkey"
            columns: ["phone_number_id"]
            isOneToOne: false
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voicemails_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "phone_users"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_vendors: {
        Row: {
          approved_amount: number | null
          assigned_at: string
          completed_at: string | null
          created_at: string
          id: string
          invoice_number: string | null
          notes: string | null
          quoted_amount: number | null
          status: string
          updated_at: string
          vendor_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          approved_amount?: number | null
          assigned_at?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          invoice_number?: string | null
          notes?: string | null
          quoted_amount?: number | null
          status?: string
          updated_at?: string
          vendor_id: string
          work_order_id: string
        }
        Update: {
          approved_amount?: number | null
          assigned_at?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          invoice_number?: string | null
          notes?: string | null
          quoted_amount?: number | null
          status?: string
          updated_at?: string
          vendor_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_vendors_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_vendors_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "automated_work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_send_password_reset_email: {
        Args: { p_admin_notes?: string; p_user_email: string }
        Returns: Json
      }
      approve_access_request_and_create_technician: {
        Args: {
          p_demo_company_name?: string
          p_request_id: string
          p_reviewed_by: string
        }
        Returns: Json
      }
      assign_user_to_demo_company: {
        Args: { p_user_email: string }
        Returns: string
      }
      calculate_chiller_health_scores: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      can_access_all_data: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_modify_data: { Args: { p_company_id: string }; Returns: boolean }
      can_switch_companies: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      check_threshold_violations: {
        Args: { p_equipment_id: string }
        Returns: {
          critical_threshold: number
          current_value: number
          sensor_type: string
          unit: string
          violation_level: string
          warning_threshold: number
        }[]
      }
      cleanup_expired_trials: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      create_complete_trial_company: {
        Args: {
          p_company_name: string
          p_user_email: string
          p_user_first_name?: string
          p_user_last_name?: string
        }
        Returns: {
          company_id: string
          days_remaining: number
          demo_data_created: boolean
          trial_expires_at: string
        }[]
      }
      create_predictive_alert_secure: {
        Args: {
          p_asset_id: string
          p_confidence_score?: number
          p_data_quality?: Json
          p_degradation_analysis?: Json
          p_finding: string
          p_maintenance_windows?: Json
          p_performance_trends?: Json
          p_predictive_timeline?: Json
          p_recommendation: string
          p_resolved_at?: string
          p_risk_level: string
          p_work_order_id?: string
        }
        Returns: Json
      }
      create_trial_company: {
        Args: {
          p_company_name: string
          p_user_email: string
          p_user_first_name?: string
          p_user_last_name?: string
        }
        Returns: string
      }
      dashboard_payload: { Args: Record<PropertyKey, never>; Returns: Json }
      debug_auth_uid: {
        Args: Record<PropertyKey, never>
        Returns: {
          auth_uid: string
          current_user_name: string
          has_jwt: boolean
          session_user_name: string
        }[]
      }
      delete_equipment: { Args: { p_equipment_id: string }; Returns: Json }
      delete_hvac_session: { Args: { p_session_id: string }; Returns: Json }
      delete_project: { Args: { p_project_id: string }; Returns: Json }
      end_user_session: {
        Args: {
          p_actions_count?: number
          p_pages_visited?: number
          p_session_id: string
        }
        Returns: undefined
      }
      equipment_dropdown: {
        Args: { p_company_id?: string; p_search?: string }
        Returns: {
          id: string
          name: string
        }[]
      }
      extend_trial: {
        Args: { p_additional_days?: number; p_company_id: string }
        Returns: string
      }
      generate_demo_data: {
        Args: { p_company_id: string; p_company_name: string }
        Returns: undefined
      }
      get_all_companies_for_super_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          contact_email: string
          contact_phone: string
          created_at: string
          id: string
          logo_url: string
          name: string
          updated_at: string
        }[]
      }
      get_audit_logs_with_profiles: {
        Args: {
          p_action?: string
          p_end_date?: string
          p_limit?: number
          p_start_date?: string
          p_table_name?: string
          p_user_id?: string
        }
        Returns: {
          action: string
          created_at: string
          id: string
          ip_address: unknown
          metadata: Json
          new_values: Json
          old_values: Json
          reason: string
          record_id: string
          session_id: string
          table_name: string
          user_agent: string
          user_email: string
          user_first_name: string
          user_id: string
          user_last_name: string
        }[]
      }
      get_current_user_company: {
        Args: Record<PropertyKey, never>
        Returns: {
          company_id: string
          company_name: string
          is_admin: boolean
          user_role: string
        }[]
      }
      get_demo_company_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_equipment_data: {
        Args: {
          p_company_id?: string
          p_limit?: number
          p_offset?: number
          p_search?: string
        }
        Returns: {
          company_id: string
          created_at: string
          id: string
          lastMaintenance: string
          location: string
          model: string
          name: string
          nextMaintenance: string
          serial_number: string
          status: string
          type: string
          updated_at: string
        }[]
      }
      get_maintenance_history: {
        Args: { p_equipment_id?: string; p_limit?: number; p_offset?: number }
        Returns: {
          air_filter_cleaned: boolean
          air_filter_status: string
          airflow_reading: number
          airflow_unit: string
          belt_condition: string
          check_date: string
          chiller_pressure_reading: number
          chiller_temperature_reading: number
          city_conductivity_us_cm: number
          cleanliness_level: string
          coils_condition: string
          company_id: string
          condenser_condition: string
          control_system_status: string
          corrective_actions: string
          dampers_operation: string
          door_operation: string
          drain_pan_status: string
          drainage_system_status: string
          drift_eliminators_condition: string
          elevator_lighting: string
          elevator_notes: string
          elevator_operation: string
          emergency_phone: string
          emergency_shutdown_status: string
          equipment_id: string
          equipment_location: string
          equipment_name: string
          equipment_type: string
          fan_assembly_status: string
          fan_bearings_lubricated: boolean
          fan_belt_condition: string
          fan_noise_level: string
          fill_media_condition: string
          floor_condition: string
          general_inspection: string
          hand_dryer_status: string
          id: string
          images: string[]
          location_id: string
          location_name: string
          location_store_number: string
          maintenance_frequency: string
          maintenance_recommendations: string
          motor_condition: string
          motor_lubrication_status: string
          notes: string
          oil_level_status: string
          pump_seals_condition: string
          reading_mode: string
          refrigerant_level: string
          restroom_notes: string
          safety_features_status: string
          seasonal_preparation_status: string
          sensor_status: string
          sensors_operation: string
          sink_status: string
          soap_supply: string
          status: Database["public"]["Enums"]["maintenance_check_status"]
          strainer_status: string
          sump_basin_condition: string
          technician_id: string
          technician_name: string
          toilet_paper_supply: string
          toilet_status: string
          tower_conductivity_us_cm: number
          troubleshooting_notes: string
          unusual_noise: boolean
          unusual_noise_description: string
          unusual_noise_elevator: boolean
          urinal_status: string
          vibration_description: string
          vibration_elevator: boolean
          vibration_monitoring: string
          vibration_observed: boolean
          water_system_status: string
        }[]
      }
      get_performance_metrics_with_profiles: {
        Args: { p_limit?: number }
        Returns: {
          api_endpoint: string
          created_at: string
          error_message: string
          error_occurred: boolean
          id: string
          load_time_ms: number
          metric_type: string
          page_route: string
          response_time_ms: number
          session_id: string
          timestamp_utc: string
          user_email: string
          user_first_name: string
          user_id: string
          user_last_name: string
        }[]
      }
      get_projects_data: {
        Args: {
          p_company_id?: string
          p_limit?: number
          p_offset?: number
          p_search?: string
        }
        Returns: {
          company_id: string
          createdat: string
          description: string
          enddate: string
          id: string
          location: string
          name: string
          priority: string
          startdate: string
          status: string
          updatedat: string
        }[]
      }
      get_recent_activities: {
        Args: Record<PropertyKey, never>
        Returns: {
          description: string
          id: string
          timestamp_val: string
          title: string
          type: string
        }[]
      }
      get_sensor_analysis: {
        Args: { p_equipment_id: string; p_hours?: number }
        Returns: {
          avg_value: number
          latest_value: number
          max_value: number
          min_value: number
          reading_count: number
          sensor_type: string
          trend_direction: string
          unit: string
        }[]
      }
      get_super_admin_user_ids: {
        Args: Record<PropertyKey, never>
        Returns: {
          user_id: string
        }[]
      }
      get_technicians_with_roles: {
        Args: Record<PropertyKey, never>
        Returns: {
          account_status: string
          company_id: string
          company_name: string
          email: string
          firstName: string
          id: string
          is_admin: boolean
          isAvailable: boolean
          lastName: string
          phone: string
          specialization: string
          status: string
          user_id: string
          user_role: string
        }[]
      }
      get_trial_info: {
        Args: { p_company_id: string }
        Returns: {
          days_remaining: number
          expires_at: string
          is_expired: boolean
          is_trial: boolean
        }[]
      }
      get_user_activities_with_profiles: {
        Args: { p_limit?: number }
        Returns: {
          action_details: Json
          activity_type: string
          component_name: string
          created_at: string
          feature_name: string
          id: string
          page_route: string
          session_id: string
          timestamp_utc: string
          user_email: string
          user_first_name: string
          user_id: string
          user_last_name: string
        }[]
      }
      get_user_company: {
        Args: Record<PropertyKey, never>
        Returns: {
          company: Json
        }[]
      }
      get_user_sessions_with_profiles: {
        Args: { p_limit?: number }
        Returns: {
          actions_count: number
          created_at: string
          duration_seconds: number
          ended_at: string
          id: string
          ip_address: unknown
          pages_visited: number
          session_id: string
          started_at: string
          user_agent: string
          user_email: string
          user_first_name: string
          user_id: string
          user_last_name: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin_or_engineer: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_chiller_asset: {
        Args: {
          equipment_row: Omit<
            Database["public"]["Tables"]["equipment"]["Row"],
            Database["public"]["Tables"]["equipment"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
      is_current_user_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_demo_user: { Args: { p_user_id?: string }; Returns: boolean }
      is_member_of: { Args: { company_id: string }; Returns: boolean }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_trial_expired: { Args: { p_company_id: string }; Returns: boolean }
      log_audit_event: {
        Args: {
          p_action: string
          p_metadata?: Json
          p_new_values?: Json
          p_old_values?: Json
          p_reason?: string
          p_record_id?: string
          p_table_name: string
        }
        Returns: string
      }
      log_performance_metric: {
        Args: {
          p_api_endpoint?: string
          p_error_message?: string
          p_error_occurred?: boolean
          p_load_time_ms?: number
          p_metric_type: string
          p_page_route?: string
          p_response_time_ms?: number
          p_session_id: string
          p_user_id: string
        }
        Returns: string
      }
      log_user_activity: {
        Args: {
          p_action_details?: Json
          p_activity_type: string
          p_component_name?: string
          p_feature_name?: string
          p_page_route?: string
          p_session_id: string
          p_user_id: string
        }
        Returns: string
      }
      migrate_user_to_uuid: {
        Args: { p_email: string; p_user_id: string }
        Returns: undefined
      }
      request_password_reset: {
        Args: {
          client_ip?: unknown
          email_address: string
          user_agent?: string
        }
        Returns: Json
      }
      reset_password: {
        Args: { new_password: string; reset_token: string }
        Returns: Json
      }
      save_staged_readings_to_sensors: {
        Args: { p_batch_id: string }
        Returns: Json
      }
      set_claim: {
        Args: { claim: string; uid: string; value: string }
        Returns: undefined
      }
      set_equipment_status: {
        Args: { p_equipment_id: string; p_status: string }
        Returns: undefined
      }
      set_project_priority: {
        Args: { p_priority: string; p_project_id: string }
        Returns: undefined
      }
      set_project_status: {
        Args: { p_project_id: string; p_status: string }
        Returns: undefined
      }
      set_technician_status: {
        Args: {
          p_account_status?: string
          p_new_status: string
          p_technician_id: string
          p_user_enabled?: boolean
        }
        Returns: undefined
      }
      start_user_session: {
        Args: {
          p_ip_address?: unknown
          p_session_id: string
          p_user_agent?: string
          p_user_id: string
        }
        Returns: string
      }
      super_admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      track_failed_login: {
        Args: { p_email: string; p_ip_address?: unknown; p_user_agent?: string }
        Returns: boolean
      }
      update_technician_role: {
        Args: {
          p_is_admin?: boolean
          p_new_role: string
          p_technician_id: string
        }
        Returns: undefined
      }
      verify_admin_access: {
        Args: { provided_password: string; user_email: string }
        Returns: Json
      }
      verify_password_reset_token: {
        Args: { reset_token: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "engineer" | "technician" | "user"
      call_direction: "inbound" | "outbound"
      call_status:
        | "ringing"
        | "answered"
        | "busy"
        | "no_answer"
        | "failed"
        | "completed"
      filter_change_status: "active" | "completed" | "overdue"
      maintenance_check_status: "completed" | "pending" | "issue_found"
      message_status: "pending" | "sent" | "delivered" | "failed"
      phone_number_type: "local" | "toll_free" | "vanity"
      user_role: "admin" | "manager" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "engineer", "technician", "user"],
      call_direction: ["inbound", "outbound"],
      call_status: [
        "ringing",
        "answered",
        "busy",
        "no_answer",
        "failed",
        "completed",
      ],
      filter_change_status: ["active", "completed", "overdue"],
      maintenance_check_status: ["completed", "pending", "issue_found"],
      message_status: ["pending", "sent", "delivered", "failed"],
      phone_number_type: ["local", "toll_free", "vanity"],
      user_role: ["admin", "manager", "user"],
    },
  },
} as const
