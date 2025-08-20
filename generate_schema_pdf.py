#!/usr/bin/env python3
"""
Medicare Healthcare App - Database Schema PDF Generator
Parse schema.sql and generate a comprehensive PDF documentation
"""

import re
import json
from datetime import datetime
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, 
    PageBreak, Frame, PageTemplate
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from reportlab.pdfgen import canvas

class DatabaseSchemaParser:
    def __init__(self, schema_file_path):
        self.schema_file_path = schema_file_path
        self.tables = []
        self.parse_schema()
    
    def parse_schema(self):
        """Parse the SQL schema file and extract all CREATE TABLE statements"""
        with open(self.schema_file_path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Remove comments and normalize whitespace
        content = re.sub(r'--.*?\n', '\n', content)
        content = re.sub(r'/\*.*?\*/', '', content, flags=re.DOTALL)
        
        # Find all CREATE TABLE statements
        table_pattern = r'CREATE TABLE\s+(\w+)\s*\((.*?)\);'
        matches = re.findall(table_pattern, content, re.DOTALL | re.IGNORECASE)
        
        for table_name, table_definition in matches:
            table_info = self.parse_table_definition(table_name, table_definition)
            self.tables.append(table_info)
        
        # Sort tables alphabetically
        self.tables.sort(key=lambda x: x['name'])
    
    def parse_table_definition(self, table_name, definition):
        """Parse individual table definition and extract column information"""
        table_info = {
            'name': table_name,
            'columns': []
        }
        
        # Split by lines and clean up
        lines = definition.split('\n')
        lines = [line.strip().rstrip(',') for line in lines if line.strip()]
        
        for line in lines:
            line = line.strip()
            if not line or line.startswith('--') or line.startswith('/*'):
                continue
            
            # Skip constraint definitions that don't define columns
            if (line.upper().startswith('CONSTRAINT') or 
                line.upper().startswith('PRIMARY KEY') or
                line.upper().startswith('FOREIGN KEY') or
                line.upper().startswith('CHECK') or
                line.upper().startswith('UNIQUE(')):
                continue
            
            column_info = self.parse_column_definition(line)
            if column_info:
                table_info['columns'].append(column_info)
        
        return table_info
    
    def parse_column_definition(self, definition):
        """Parse individual column definition"""
        definition = definition.strip()
        if not definition:
            return None
        
        # Remove trailing comma
        definition = definition.rstrip(',').strip()
        
        # Split by spaces to get parts
        parts = definition.split()
        if len(parts) < 2:
            return None
        
        column_name = parts[0].strip()
        
        # Extract data type (handle complex types like VARCHAR(255))
        type_match = re.search(r'(\w+(?:\[\])?(?:\([^)]+\))?)', definition)
        data_type = type_match.group(1) if type_match else parts[1]
        
        # Determine nullability
        nullable = "YES"
        if re.search(r'\bNOT\s+NULL\b', definition, re.IGNORECASE):
            nullable = "NO"
        
        # Extract constraints and extras
        extras = []
        
        # Primary key
        if re.search(r'\bPRIMARY\s+KEY\b', definition, re.IGNORECASE):
            extras.append("PK")
        
        # Foreign key references
        fk_match = re.search(r'\bREFERENCES\s+(\w+)\((\w+)\)', definition, re.IGNORECASE)
        if fk_match:
            extras.append(f"FK → {fk_match.group(1)}({fk_match.group(2)})")
        
        # Default values
        default_match = re.search(r'\bDEFAULT\s+([^,\s]+(?:\s+[^,\s]+)*)', definition, re.IGNORECASE)
        if default_match:
            default_value = default_match.group(1).strip()
            # Clean up common default values
            if default_value.upper() == 'CURRENT_TIMESTAMP':
                extras.append("DEFAULT: NOW()")
            elif default_value.startswith("'") and default_value.endswith("'"):
                extras.append(f"DEFAULT: {default_value}")
            elif default_value.lower() in ['true', 'false']:
                extras.append(f"DEFAULT: {default_value.upper()}")
            elif default_value.isdigit() or default_value.replace('.', '').isdigit():
                extras.append(f"DEFAULT: {default_value}")
            else:
                extras.append(f"DEFAULT: {default_value}")
        
        # Check constraints
        check_match = re.search(r'\bCHECK\s*\(([^)]+)\)', definition, re.IGNORECASE)
        if check_match:
            extras.append(f"CHECK: {check_match.group(1).strip()}")
        
        # Unique constraint
        if re.search(r'\bUNIQUE\b', definition, re.IGNORECASE):
            extras.append("UNIQUE")
        
        # Auto-generated UUID
        if re.search(r'\buuid_generate_v4\(\)\b|\bgen_random_uuid\(\)\b', definition, re.IGNORECASE):
            extras.append("AUTO-UUID")
        
        return {
            'name': column_name,
            'type': data_type,
            'nullable': nullable,
            'extra': ', '.join(extras) if extras else ''
        }

class SchemaPDFGenerator:
    def __init__(self, parser, output_filename):
        self.parser = parser
        self.output_filename = output_filename
        self.styles = getSampleStyleSheet()
        self.setup_custom_styles()
    
    def setup_custom_styles(self):
        """Setup custom styles for the PDF"""
        self.styles.add(ParagraphStyle(
            name='CustomTitle',
            parent=self.styles['Title'],
            fontSize=24,
            spaceAfter=30,
            textColor=colors.darkblue,
            alignment=TA_CENTER
        ))
        
        self.styles.add(ParagraphStyle(
            name='TableHeader',
            parent=self.styles['Heading2'],
            fontSize=14,
            spaceAfter=10,
            spaceBefore=20,
            textColor=colors.darkgreen,
            leftIndent=0
        ))
        
        self.styles.add(ParagraphStyle(
            name='TableCount',
            parent=self.styles['Normal'],
            fontSize=10,
            textColor=colors.grey,
            alignment=TA_CENTER
        ))
    
    def generate_pdf(self):
        """Generate the complete PDF document"""
        doc = SimpleDocTemplate(
            self.output_filename,
            pagesize=A4,
            rightMargin=50,
            leftMargin=50,
            topMargin=50,
            bottomMargin=50
        )
        
        story = []
        
        # Title page
        story.extend(self.create_title_page())
        story.append(PageBreak())
        
        # Table of contents
        story.extend(self.create_table_of_contents())
        story.append(PageBreak())
        
        # Database overview
        story.extend(self.create_overview())
        story.append(PageBreak())
        
        # Individual tables
        for i, table in enumerate(self.parser.tables):
            story.extend(self.create_table_documentation(table))
            if i < len(self.parser.tables) - 1:  # Don't add page break after last table
                story.append(PageBreak())
        
        # Build PDF
        doc.build(story)
        print(f"✅ PDF generated successfully: {self.output_filename}")
    
    def create_title_page(self):
        """Create the title page"""
        story = []
        
        story.append(Spacer(1, 2*inch))
        
        title = Paragraph("Medicare Healthcare App", self.styles['CustomTitle'])
        story.append(title)
        story.append(Spacer(1, 0.5*inch))
        
        subtitle = Paragraph("Database Schema Documentation", self.styles['Heading1'])
        subtitle.alignment = TA_CENTER
        story.append(subtitle)
        story.append(Spacer(1, 0.3*inch))
        
        version_info = Paragraph("Version 2.0 - Comprehensive Healthcare Platform", self.styles['Heading2'])
        version_info.alignment = TA_CENTER
        story.append(version_info)
        story.append(Spacer(1, 1*inch))
        
        # Summary statistics
        stats_data = [
            ['Total Tables', str(len(self.parser.tables))],
            ['Total Columns', str(sum(len(table['columns']) for table in self.parser.tables))],
            ['Generated On', datetime.now().strftime('%Y-%m-%d %H:%M:%S')],
            ['Features', 'Multi-role system, Lab management, Integrations, Security, Audit trail'],
            ['Compliance', 'HIPAA, GDPR ready']
        ]
        
        stats_table = Table(stats_data, colWidths=[2*inch, 3.5*inch])
        stats_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.lightgrey),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ]))
        
        story.append(stats_table)
        
        return story
    
    def create_table_of_contents(self):
        """Create table of contents"""
        story = []
        
        story.append(Paragraph("Table of Contents", self.styles['Heading1']))
        story.append(Spacer(1, 0.3*inch))
        
        toc_data = [['Table Name', 'Columns', 'Page']]
        
        page_num = 4  # Starting page after title, TOC, and overview
        for table in self.parser.tables:
            toc_data.append([
                table['name'],
                str(len(table['columns'])),
                str(page_num)
            ])
            page_num += 1
        
        toc_table = Table(toc_data, colWidths=[3*inch, 1*inch, 1*inch])
        toc_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.darkblue),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.lightgrey]),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
        ]))
        
        story.append(toc_table)
        
        return story
    
    def create_overview(self):
        """Create database overview"""
        story = []
        
        story.append(Paragraph("Database Overview", self.styles['Heading1']))
        story.append(Spacer(1, 0.2*inch))
        
        overview_text = """
        The Medicare Healthcare App database is a comprehensive PostgreSQL schema designed for a modern healthcare platform. 
        It supports multiple user roles (patients, doctors, lab technicians, and administrators) with complete healthcare 
        workflow management including appointments, medical records, prescriptions, lab tests, payments, and integrations.
        
        Key Features:
        • Multi-role authentication and authorization system
        • Complete appointment scheduling and management
        • Medical records and prescription management
        • Laboratory test ordering and results management
        • Payment processing and financial tracking
        • Real-time notifications and messaging
        • Device integration for smart health monitoring
        • Comprehensive audit trail and security logging
        • Third-party integrations (EHR, payment gateways, analytics)
        • HIPAA and GDPR compliance features
        """
        
        story.append(Paragraph(overview_text, self.styles['Normal']))
        story.append(Spacer(1, 0.3*inch))
        
        # Table categories
        categories = {
            'User Management': ['users', 'user_profiles', 'doctors', 'admins'],
            'Healthcare Core': ['appointments', 'medical_records', 'prescriptions', 'medications'],
            'Laboratory System': ['labs', 'lab_tests', 'lab_test_categories', 'lab_test_orders', 'lab_test_order_items', 'lab_test_results', 'lab_equipment'],
            'Communication': ['consultation_sessions', 'chat_messages', 'notifications'],
            'Payments & Finance': ['payments', 'payment_methods'],
            'Device Integration': ['smart_devices', 'device_readings', 'medical_device_integrations'],
            'System & Security': ['system_settings', 'system_integrations', 'audit_log', 'security_events', 'medical_record_access_log'],
            'Settings & Preferences': ['doctor_settings', 'lab_settings', 'doctor_availability', 'notification_preferences'],
            'Reviews & Ratings': ['reviews'],
            'Integrations': ['ehr_integrations']
        }
        
        story.append(Paragraph("Table Categories:", self.styles['Heading2']))
        
        for category, tables in categories.items():
            story.append(Paragraph(f"<b>{category}</b> ({len(tables)} tables)", self.styles['Normal']))
            table_list = ", ".join(tables)
            story.append(Paragraph(f"&nbsp;&nbsp;&nbsp;&nbsp;{table_list}", self.styles['Normal']))
            story.append(Spacer(1, 0.1*inch))
        
        return story
    
    def create_table_documentation(self, table):
        """Create documentation for a single table"""
        story = []
        
        # Table header
        table_title = f"Table: {table['name']}"
        story.append(Paragraph(table_title, self.styles['TableHeader']))
        
        # Column count
        column_count = f"Columns: {len(table['columns'])}"
        story.append(Paragraph(column_count, self.styles['TableCount']))
        story.append(Spacer(1, 0.2*inch))
        
        # Columns table
        data = [['Column Name', 'Type', 'Nullable', 'Extra']]
        
        for column in table['columns']:
            data.append([
                column['name'],
                column['type'],
                column['nullable'],
                column['extra']
            ])
        
        # Create table with appropriate column widths
        col_widths = [2*inch, 1.5*inch, 0.8*inch, 2.2*inch]
        columns_table = Table(data, colWidths=col_widths, repeatRows=1)
        
        # Apply styling
        columns_table.setStyle(TableStyle([
            # Header styling
            ('BACKGROUND', (0, 0), (-1, 0), colors.darkblue),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 10),
            
            # Data rows styling
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 1), (-1, -1), 8),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.lightgrey]),
            
            # Grid and alignment
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            
            # Special formatting for nullable column
            ('ALIGN', (2, 0), (2, -1), 'CENTER'),
            
            # Wrap text in Extra column
            ('VALIGN', (3, 0), (3, -1), 'TOP'),
        ]))
        
        story.append(columns_table)
        story.append(Spacer(1, 0.3*inch))
        
        return story

def main():
    """Main function to generate the PDF"""
    schema_file_path = "database/schema.sql"
    output_filename = f"Medicare_Healthcare_Database_Schema_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
    
    try:
        print("🔍 Parsing schema.sql file...")
        parser = DatabaseSchemaParser(schema_file_path)
        print(f"📊 Found {len(parser.tables)} tables")
        
        print("📄 Generating PDF documentation...")
        generator = SchemaPDFGenerator(parser, output_filename)
        generator.generate_pdf()
        
        print("\n✨ Summary:")
        print(f"   📁 Schema file: {schema_file_path}")
        print(f"   📄 Output PDF: {output_filename}")
        print(f"   🗃️  Total tables: {len(parser.tables)}")
        print(f"   📋 Total columns: {sum(len(table['columns']) for table in parser.tables)}")
        
        # Print table list
        print("\n📋 Tables processed:")
        for i, table in enumerate(parser.tables, 1):
            print(f"   {i:2d}. {table['name']} ({len(table['columns'])} columns)")
        
    except FileNotFoundError:
        print(f"❌ Error: Schema file '{schema_file_path}' not found!")
        print("   Make sure you're running this script from the medicare-healthcare-app directory.")
    except Exception as e:
        print(f"❌ Error generating PDF: {str(e)}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
