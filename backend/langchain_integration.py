from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_community.llms import OpenAI
import requests
import json
from typing import Dict, List, Any
from config import GEMINI_API_KEY, GROK_API_KEY, OPENAI_API_KEY

class LangChainIntegration:
    def __init__(self):
        # Initialize LLMs only if API keys are provided
        self.gemini_llm = None
        self.openai_llm = None
        
        if GEMINI_API_KEY and GEMINI_API_KEY != "your_gemini_api_key_here":
            try:
                self.gemini_llm = ChatGoogleGenerativeAI(
                    model="gemini-pro",
                    google_api_key=GEMINI_API_KEY,
                    temperature=0.7
                )
            except Exception as e:
                print(f"Failed to initialize Gemini: {e}")
        
        if OPENAI_API_KEY and OPENAI_API_KEY != "your_openai_api_key_here":
            try:
                self.openai_llm = OpenAI(
                    openai_api_key=OPENAI_API_KEY,
                    temperature=0.7
                )
            except Exception as e:
                print(f"Failed to initialize OpenAI: {e}")
        
        # Initialize prompt templates
        self._setup_prompt_templates()
    
    def _setup_prompt_templates(self):
        """Setup all prompt templates for different AI tasks"""
        
        # Project Planning Template
        self.project_planning_template = PromptTemplate(
            input_variables=["project_name", "description", "requirements", "timeline"],
            template="""
            As an expert project manager, analyze the following project and provide a comprehensive project plan:
            
            Project Name: {project_name}
            Description: {description}
            Requirements: {requirements}
            Timeline: {timeline}
            
            Please provide:
            1. A detailed project breakdown with phases
            2. Key milestones and deliverables
            3. Risk assessment and mitigation strategies
            4. Resource requirements
            5. Timeline recommendations
            6. Success metrics and KPIs
            
            Format your response as a structured JSON with clear sections.
            """
        )
        
        # Task Suggestion Template
        self.task_suggestion_template = PromptTemplate(
            input_variables=["project_context", "current_progress", "goals"],
            template="""
            Based on the project context and current progress, suggest the next tasks to work on:
            
            Project Context: {project_context}
            Current Progress: {current_progress}%
            Goals: {goals}
            
            Provide:
            1. 3-5 specific, actionable tasks
            2. Priority level for each task
            3. Estimated time to complete
            4. Dependencies between tasks
            5. Skills/resources needed
            
            Format as JSON with task details.
            """
        )
        
        # Risk Assessment Template
        self.risk_assessment_template = PromptTemplate(
            input_variables=["project_details", "team_size", "timeline", "budget"],
            template="""
            Conduct a comprehensive risk assessment for this project:
            
            Project Details: {project_details}
            Team Size: {team_size}
            Timeline: {timeline}
            Budget: {budget}
            
            Identify and analyze:
            1. Technical risks
            2. Timeline risks
            3. Resource risks
            4. External risks
            5. Mitigation strategies for each risk
            6. Risk probability and impact scores
            
            Provide actionable recommendations.
            """
        )
        
        # Progress Analysis Template
        self.progress_analysis_template = PromptTemplate(
            input_variables=["project_data", "team_performance", "timeline"],
            template="""
            Analyze the current project progress and provide insights:
            
            Project Data: {project_data}
            Team Performance: {team_performance}
            Timeline: {timeline}
            
            Provide:
            1. Progress analysis and trends
            2. Performance bottlenecks
            3. Timeline adjustments needed
            4. Resource optimization suggestions
            5. Next steps recommendations
            6. Success probability assessment
            
            Be specific and actionable in your recommendations.
            """
        )
        
        # Smart Scheduling Template
        self.smart_scheduling_template = PromptTemplate(
            input_variables=["tasks", "team_availability", "deadlines", "dependencies"],
            template="""
            Create an optimal schedule for the following tasks:
            
            Tasks: {tasks}
            Team Availability: {team_availability}
            Deadlines: {deadlines}
            Dependencies: {dependencies}
            
            Provide:
            1. Optimized task sequence
            2. Resource allocation
            3. Critical path analysis
            4. Buffer time recommendations
            5. Risk mitigation in scheduling
            6. Alternative scheduling options
            
            Consider team capacity and realistic timelines.
            """
        )
    
    def get_project_plan(self, project_name: str, description: str, requirements: str, timeline: str) -> Dict[str, Any]:
        """Generate AI-powered project plan using Gemini"""
        if not self.gemini_llm:
            return {
                "success": False, 
                "error": "Gemini API key not configured", 
                "model": "gemini",
                "data": {
                    "phases": [
                        {"name": "Planning Phase", "description": "Define project scope and requirements"},
                        {"name": "Development Phase", "description": "Implement core features"},
                        {"name": "Testing Phase", "description": "Test and validate functionality"},
                        {"name": "Deployment Phase", "description": "Deploy and monitor the project"}
                    ]
                }
            }
        
        try:
            chain = LLMChain(llm=self.gemini_llm, prompt=self.project_planning_template)
            result = chain.run(
                project_name=project_name,
                description=description,
                requirements=requirements,
                timeline=timeline
            )
            return {"success": True, "data": result, "model": "gemini"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "gemini"}
    
    def get_task_suggestions(self, project_context: str, current_progress: float, goals: str) -> Dict[str, Any]:
        """Generate task suggestions using Gemini"""
        if not self.gemini_llm:
            return {
                "success": False, 
                "error": "Gemini API key not configured", 
                "model": "gemini",
                "data": {
                    "tasks": [
                        {"title": "Review project requirements", "description": "Analyze and document all project requirements", "priority": "high"},
                        {"title": "Create project timeline", "description": "Develop a detailed project schedule", "priority": "high"},
                        {"title": "Set up development environment", "description": "Prepare tools and infrastructure", "priority": "medium"},
                        {"title": "Implement core features", "description": "Develop the main functionality", "priority": "high"}
                    ]
                }
            }
        
        try:
            chain = LLMChain(llm=self.gemini_llm, prompt=self.task_suggestion_template)
            result = chain.run(
                project_context=project_context,
                current_progress=current_progress,
                goals=goals
            )
            return {"success": True, "data": result, "model": "gemini"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "gemini"}
    
    def assess_risks(self, project_details: str, team_size: int, timeline: str, budget: str) -> Dict[str, Any]:
        """Conduct risk assessment using Gemini"""
        if not self.gemini_llm:
            return {
                "success": False, 
                "error": "Gemini API key not configured", 
                "model": "gemini",
                "data": {
                    "risks": [
                        {"type": "Technical Risk", "description": "Technology complexity may cause delays", "probability": "medium", "impact": "high"},
                        {"type": "Timeline Risk", "description": "Project deadline may be too aggressive", "probability": "high", "impact": "medium"},
                        {"type": "Resource Risk", "description": "Insufficient team capacity", "probability": "low", "impact": "high"}
                    ]
                }
            }
        
        try:
            chain = LLMChain(llm=self.gemini_llm, prompt=self.risk_assessment_template)
            result = chain.run(
                project_details=project_details,
                team_size=team_size,
                timeline=timeline,
                budget=budget
            )
            return {"success": True, "data": result, "model": "gemini"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "gemini"}
    
    def analyze_progress(self, project_data: str, team_performance: str, timeline: str) -> Dict[str, Any]:
        """Analyze project progress using Gemini"""
        if not self.gemini_llm:
            return {
                "success": False, 
                "error": "Gemini API key not configured", 
                "model": "gemini",
                "data": {
                    "insights": ["Project is on track", "Consider adding buffer time", "Team performance is good"],
                    "recommendations": ["Continue current pace", "Monitor closely", "Prepare for testing phase"]
                }
            }
        
        try:
            chain = LLMChain(llm=self.gemini_llm, prompt=self.progress_analysis_template)
            result = chain.run(
                project_data=project_data,
                team_performance=team_performance,
                timeline=timeline
            )
            return {"success": True, "data": result, "model": "gemini"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "gemini"}
    
    def create_smart_schedule(self, tasks: str, team_availability: str, deadlines: str, dependencies: str) -> Dict[str, Any]:
        """Create smart schedule using Gemini"""
        if not self.gemini_llm:
            return {
                "success": False, 
                "error": "Gemini API key not configured", 
                "model": "gemini",
                "data": {
                    "schedule": [
                        {"task": "Planning", "duration": "2 days", "start": "Day 1"},
                        {"task": "Development", "duration": "5 days", "start": "Day 3"},
                        {"task": "Testing", "duration": "2 days", "start": "Day 8"},
                        {"task": "Deployment", "duration": "1 day", "start": "Day 10"}
                    ]
                }
            }
        
        try:
            chain = LLMChain(llm=self.gemini_llm, prompt=self.smart_scheduling_template)
            result = chain.run(
                tasks=tasks,
                team_availability=team_availability,
                deadlines=deadlines,
                dependencies=dependencies
            )
            return {"success": True, "data": result, "model": "gemini"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "gemini"}
    
    def get_grok_suggestions(self, query: str) -> Dict[str, Any]:
        """Get suggestions from Grok API (placeholder implementation)"""
        try:
            # Note: This is a placeholder. Grok API integration would go here
            # For now, we'll use a mock response
            mock_response = {
                "suggestions": [
                    "Consider breaking down large tasks into smaller, manageable chunks",
                    "Implement daily standup meetings for better team coordination",
                    "Use project management tools for better tracking and visibility",
                    "Set up automated notifications for deadline reminders"
                ],
                "confidence": 0.85
            }
            return {"success": True, "data": mock_response, "model": "grok"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "grok"}
    
    def get_openai_insights(self, project_data: str) -> Dict[str, Any]:
        """Get insights using OpenAI"""
        try:
            # This would use OpenAI for additional insights
            # For now, we'll use a mock response
            mock_response = {
                "insights": [
                    "Project timeline appears realistic based on current progress",
                    "Consider adding buffer time for testing phases",
                    "Team communication could be improved with regular check-ins"
                ],
                "recommendations": [
                    "Implement weekly progress reviews",
                    "Add automated testing to reduce manual effort",
                    "Consider pair programming for complex features"
                ]
            }
            return {"success": True, "data": mock_response, "model": "openai"}
        except Exception as e:
            return {"success": False, "error": str(e), "model": "openai"}

# Initialize the integration
langchain_integration = LangChainIntegration()
