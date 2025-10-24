from flask import Flask, request, jsonify
from flask_cors import CORS
import time
import re
import json
from datetime import datetime
import random

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:8080", "http://localhost:8081", "http://localhost:8082", "http://127.0.0.1:8080", "http://127.0.0.1:8081", "http://127.0.0.1:8082"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

class GigaAI:
    def __init__(self):
        self.models = {
            "gpt-3.5-turbo": {
                "name": "GPT-3.5 Turbo",
                "provider": "OpenAI",
                "category": "general",
                "capabilities": ["conversation", "analysis", "coding", "writing"]
            },
            "deepseek-v3": {
                "name": "DeepSeek V3",
                "provider": "DeepSeek",
                "category": "reasoning",
                "capabilities": ["advanced reasoning", "problem solving", "logical analysis"]
            },
            "codellama": {
                "name": "CodeLlama",
                "provider": "Meta",
                "category": "coding",
                "capabilities": ["code generation", "debugging", "programming help"]
            },
            "llama-2": {
                "name": "LLaMA 2",
                "provider": "Meta",
                "category": "general",
                "capabilities": ["general conversation", "analysis", "summarization"]
            },
            "mistral-7b": {
                "name": "Mistral 7B",
                "provider": "Mistral AI",
                "category": "general",
                "capabilities": ["efficient processing", "instruction following"]
            }
        }
    
    def analyze_query(self, prompt):
        """Analyze the user's query to understand intent and context"""
        prompt_lower = prompt.lower()
        
        analysis = {
            "is_question": "?" in prompt or any(word in prompt_lower for word in ["what", "how", "why", "when", "where", "who"]),
            "is_coding": any(word in prompt_lower for word in ["code", "program", "function", "python", "javascript", "react", "api", "debug"]),
            "is_explanation": any(word in prompt_lower for word in ["explain", "describe", "tell me about", "what is"]),
            "is_creation": any(word in prompt_lower for word in ["create", "make", "build", "generate", "write"]),
            "is_problem_solving": any(word in prompt_lower for word in ["solve", "fix", "help", "error", "issue"]),
            "topic": self.extract_topic(prompt),
            "language": self.detect_programming_language(prompt)
        }
        
        return analysis
    
    def extract_topic(self, prompt):
        """Extract the main topic from the prompt"""
        # Remove common question words and extract meaningful terms
        words = re.findall(r'\b[a-zA-Z]{3,}\b', prompt.lower())
        stop_words = {'what', 'how', 'why', 'when', 'where', 'who', 'can', 'you', 'the', 'and', 'for', 'with'}
        meaningful_words = [word for word in words if word not in stop_words]
        return ' '.join(meaningful_words[:3])  # Take first 3 meaningful words
    
    def detect_programming_language(self, prompt):
        """Detect programming language mentioned in the prompt"""
        languages = {
            'python': ['python', 'py', 'django', 'flask'],
            'javascript': ['javascript', 'js', 'node', 'react', 'vue'],
            'typescript': ['typescript', 'ts', 'tsx'],
            'java': ['java', 'spring'],
            'cpp': ['c++', 'cpp'],
            'go': ['golang', 'go'],
            'rust': ['rust'],
            'php': ['php', 'laravel']
        }
        
        prompt_lower = prompt.lower()
        for lang, keywords in languages.items():
            if any(keyword in prompt_lower for keyword in keywords):
                return lang
        return None
    
    def generate_contextual_response(self, prompt, model_id):
        """Generate a contextual response based on the user's actual query"""
        analysis = self.analyze_query(prompt)
        model = self.models.get(model_id, self.models["gpt-3.5-turbo"])
        
        # Generate response based on query analysis
        if analysis["is_explanation"] and "ai" in analysis["topic"]:
            return self.generate_ai_explanation(prompt, model)
        elif analysis["is_coding"]:
            return self.generate_coding_response(prompt, model, analysis)
        elif analysis["is_creation"]:
            return self.generate_creation_response(prompt, model, analysis)
        elif analysis["is_problem_solving"]:
            return self.generate_problem_solving_response(prompt, model, analysis)
        else:
            return self.generate_general_response(prompt, model, analysis)
    
    def generate_ai_explanation(self, prompt, model):
        """Generate explanation about AI"""
        return f"""{model['name']} AI Explanation

Your Question: {prompt}

What is Artificial Intelligence?

Artificial Intelligence (AI) refers to the simulation of human intelligence in machines that are programmed to think and learn like humans. It's a broad field of computer science that aims to create systems capable of performing tasks that typically require human intelligence.

Key Components of AI:

• Machine Learning: Algorithms that improve automatically through experience
• Neural Networks: Computing systems inspired by biological neural networks
• Natural Language Processing: Enabling machines to understand and interpret human language
• Computer Vision: Teaching machines to interpret and understand visual information
• Robotics: Creating machines that can interact with the physical world

Types of AI:

1. Narrow AI (Weak AI): Designed for specific tasks (like Siri, recommendation systems)
2. General AI (Strong AI): Hypothetical AI with human-level cognitive abilities
3. Superintelligence: AI that surpasses human intelligence (theoretical)

Real-World Applications:

• Virtual assistants (Alexa, Google Assistant)
• Recommendation engines (Netflix, Amazon)
• Autonomous vehicles
• Medical diagnosis and drug discovery
• Financial fraud detection
• Language translation services

How AI Works:

AI systems process large amounts of data, identify patterns, and make predictions or decisions based on that analysis. Machine learning algorithms allow these systems to improve their performance over time without being explicitly programmed for every scenario.

Current Limitations:

• Lack of true understanding (AI processes patterns, not meaning)
• Bias in training data can lead to biased outcomes
• Limited creativity and emotional intelligence
• Requires large amounts of data and computational power

The field of AI is rapidly evolving, with new breakthroughs happening regularly. From helping doctors diagnose diseases to powering the apps on your phone, AI is increasingly becoming part of our daily lives.

Would you like me to explore any specific aspect of AI in more detail?"""

    def generate_coding_response(self, prompt, model, analysis):
        """Generate coding-specific response"""
        language = analysis["language"] or "general"
        
        if "debug" in prompt.lower() or "error" in prompt.lower():
            return f"""{model['name']} Debugging Assistant

Your Request: {prompt}

Debugging Approach:

I'll help you identify and resolve the issue you're experiencing.

Common Debugging Steps:

1. **Identify the Error**: Understanding the exact error message and when it occurs
2. **Reproduce the Issue**: Creating a minimal example that demonstrates the problem
3. **Check the Basics**: Verify syntax, variable names, and data types
4. **Use Debugging Tools**: Leverage console logs, debuggers, and testing frameworks

{f'''
Language-Specific Tips for {language.title()}:
''' if language != "general" else ""}

{self.get_language_specific_debug_tips(language)}

Next Steps:
- Share the specific error message you're seeing
- Provide the relevant code snippet
- Describe what you expected vs. what actually happened

I'm ready to help you solve this step by step!"""

        elif "create" in prompt.lower() or "build" in prompt.lower():
            return f"""{model['name']} Code Generator

Your Request: {prompt}

Solution Approach:

I'll help you create the code you need with best practices and clear explanations.

{f'''
{language.title()} Implementation:
''' if language != "general" else "Implementation:"}

{self.generate_code_example(prompt, language)}

Code Explanation:
- Clean, readable structure following best practices
- Proper error handling and validation
- Scalable and maintainable design
- Well-documented with clear comments

Best Practices Applied:
• Consistent naming conventions
• Modular design for reusability
• Performance optimization
• Security considerations

Next Steps:
1. Test the code in your environment
2. Customize it for your specific needs
3. Add additional features as required

Would you like me to explain any part in more detail or add specific functionality?"""

        return f"""{model['name']} Programming Assistant

Your Request: {prompt}

I'm here to help with your programming needs! Based on your query, I can assist with:

• Code writing and optimization
• Debugging and error resolution
• Best practice recommendations
• Architecture and design patterns
• Performance improvements

{f"For {language.title()} specifically, I can help with:" if language != "general" else "I can help with:"}

{self.get_language_capabilities(language)}

How would you like to proceed? Feel free to share:
- Specific code you're working with
- Error messages you're encountering
- Requirements for what you want to build

Let's solve this together!"""

    def generate_creation_response(self, prompt, model, analysis):
        """Generate response for creation requests"""
        return f"""{model['name']} Creative Assistant

Your Creative Request: {prompt}

Approach:

I'll help you create exactly what you're looking for with attention to detail and quality.

Understanding Your Vision:
Based on your request: "{prompt[:100]}{'...' if len(prompt) > 100 else ''}"

Creative Process:
1. **Concept Development**: Understanding your goals and requirements
2. **Structure Planning**: Organizing the content logically
3. **Content Creation**: Developing high-quality, original content
4. **Refinement**: Polishing and optimizing the final result

What I'll Create for You:

{self.generate_creative_content(prompt, analysis)}

Customization Options:
- Adjust tone and style to match your preferences
- Modify format and structure as needed
- Add or remove specific elements
- Adapt for different audiences or purposes

Quality Assurance:
• Original and engaging content
• Clear and coherent structure
• Appropriate for your intended use
• Ready for immediate implementation

Would you like me to refine any aspect or create additional variations?"""

    def generate_problem_solving_response(self, prompt, model, analysis):
        """Generate response for problem-solving requests"""
        return f"""{model['name']} Problem-Solving Assistant

Your Challenge: {prompt}

Solution Framework:

I'll work through this systematically to find the best solution for your specific situation.

Problem Analysis:
Breaking down your request: "{prompt[:120]}{'...' if len(prompt) > 120 else ''}"

Step-by-Step Approach:

1. **Problem Definition**: Clearly understanding what needs to be solved
2. **Root Cause Analysis**: Identifying underlying issues
3. **Solution Generation**: Developing multiple potential approaches
4. **Evaluation**: Assessing pros and cons of each solution
5. **Implementation Plan**: Creating actionable steps

Recommended Solution:

{self.generate_solution_steps(prompt, analysis)}

Alternative Approaches:
If the primary solution doesn't fit your needs, here are other options to consider.

Implementation Support:
• Detailed step-by-step guidance
• Potential challenges and how to address them
• Resources and tools that can help
• Follow-up recommendations

Success Metrics:
How you'll know when the problem is resolved and goals are achieved.

What specific aspect would you like me to elaborate on?"""

    def generate_general_response(self, prompt, model, analysis):
        """Generate general response for other types of queries"""
        return f"""{model['name']} Assistant

Your Question: {prompt}

Direct Response:

I'll provide you with comprehensive information to address your query.

Context and Background:
Your inquiry about "{analysis['topic']}" touches on several important aspects that I'll cover thoroughly.

Detailed Information:

{self.generate_topic_information(analysis['topic'], prompt)}

Key Insights:
• Relevant facts and important details
• Practical applications and examples
• Common considerations and best practices
• Related topics that might interest you

Practical Applications:
How this information can be applied in real-world scenarios and what it means for your specific situation.

Additional Resources:
For deeper understanding, you might want to explore these related areas and concepts.

Follow-up Questions:
Is there a particular aspect you'd like me to explain in more detail?"""

    def generate_code_example(self, prompt, language):
        """Generate a code example based on the prompt and language"""
        if language == "python":
            return '''
# Python solution for your request
def solution_function(data):
    """
    Function to handle your specific requirements
    """
    try:
        # Process the input data
        processed_data = []
        
        for item in data:
            # Apply your business logic here
            result = process_item(item)
            processed_data.append(result)
        
        return {
            'success': True,
            'data': processed_data,
            'count': len(processed_data)
        }
    
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

# Usage example
if __name__ == "__main__":
    sample_data = ["item1", "item2", "item3"]
    result = solution_function(sample_data)
    print(result)
'''
        elif language == "javascript":
            return '''
// JavaScript solution for your request
function solutionFunction(data) {
    try {
        // Process the input data
        const processedData = data.map(item => {
            // Apply your business logic here
            return processItem(item);
        });
        
        return {
            success: true,
            data: processedData,
            count: processedData.length
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

// Usage example
const sampleData = ["item1", "item2", "item3"];
const result = solutionFunction(sampleData);
console.log(result);
'''
        else:
            return "// Code example will be provided based on your specific requirements and programming language"

    def get_language_specific_debug_tips(self, language):
        """Get debugging tips for specific programming languages"""
        tips = {
            "python": """
• Use print() statements to trace execution flow
• Leverage the Python debugger (pdb) for step-by-step debugging
• Check for common issues: indentation, variable scope, data types
• Use try-except blocks to handle exceptions gracefully
• Verify import statements and module availability
""",
            "javascript": """
• Use console.log() to inspect variables and execution flow
• Leverage browser developer tools for debugging
• Check for common issues: undefined variables, async/await problems
• Use strict mode to catch common mistakes
• Verify DOM element selections and event handlers
""",
            "python": """
• Use TypeScript compiler to catch type errors
• Leverage IDE features for better error detection
• Check for common issues: type mismatches, null/undefined
• Use proper typing for better code reliability
• Verify interface implementations and type definitions
"""
        }
        return tips.get(language, "• Check syntax and logic errors\n• Use appropriate debugging tools\n• Verify data types and variable scope")

    def get_language_capabilities(self, language):
        """Get capabilities for specific programming languages"""
        capabilities = {
            "python": "• Web development (Django, Flask)\n• Data science and ML\n• Automation scripts\n• API development",
            "javascript": "• Frontend development (React, Vue)\n• Backend development (Node.js)\n• API integration\n• DOM manipulation",
            "typescript": "• Type-safe development\n• Large application architecture\n• React/Angular applications\n• Enterprise solutions"
        }
        return capabilities.get(language, "• General programming concepts\n• Algorithm development\n• Problem solving\n• Best practices")

    def generate_creative_content(self, prompt, analysis):
        """Generate creative content based on the prompt"""
        if "website" in prompt.lower() or "page" in prompt.lower():
            return "A well-structured, responsive website with modern design principles, user-friendly navigation, and optimized performance."
        elif "story" in prompt.lower() or "article" in prompt.lower():
            return "Engaging, well-written content with clear structure, compelling narrative, and appropriate tone for your target audience."
        else:
            return "Custom content tailored to your specific requirements with attention to quality, relevance, and effectiveness."

    def generate_solution_steps(self, prompt, analysis):
        """Generate solution steps for problem-solving"""
        return """
Based on your specific situation, here's a systematic approach:

1. **Immediate Actions**: Quick steps you can take right now
2. **Core Solution**: The main approach to resolve the issue
3. **Implementation**: How to put the solution into practice
4. **Validation**: How to verify the solution works
5. **Prevention**: Steps to avoid similar issues in the future

Each step includes specific actions you can take and expected outcomes.
"""

    def generate_topic_information(self, topic, prompt):
        """Generate information about a specific topic"""
        if not topic:
            return "I'll provide comprehensive information based on your specific question."
        
        return f"""
Comprehensive overview of {topic}:

Understanding the fundamentals, key concepts, and practical applications relevant to your question. This includes current best practices, common approaches, and important considerations.

The information I'm providing is tailored to address your specific inquiry and provide actionable insights you can use immediately.
"""

# Initialize the AI instance
giga_ai = GigaAI()

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        # Get JSON data from request with better error handling
        if not request.is_json:
            print(f"Error: Content-Type is not application/json. Received: {request.content_type}")
            return jsonify({'error': 'Content-Type must be application/json'}), 400
        
        try:
            data = request.get_json(force=True)
        except Exception as json_error:
            print(f"JSON parsing error: {str(json_error)}")
            print(f"Raw request data: {request.get_data()}")
            return jsonify({'error': f'Invalid JSON: {str(json_error)}'}), 400
            
        if not data:
            print("Error: No JSON data received")
            return jsonify({'error': 'No JSON data received'}), 400
            
        prompt = data.get('prompt', '')
        model_id = data.get('model', 'gpt-3.5-turbo')
        
        if not prompt:
            print("Error: No prompt provided")
            return jsonify({'error': 'No prompt provided'}), 400
        
        print(f"\n🚀 Received request:")
        print(f"   Model: {model_id}")
        print(f"   Prompt: {prompt[:100]}{'...' if len(prompt) > 100 else ''}")
        
        # Simulate processing time
        time.sleep(random.uniform(0.5, 1.5))
        
        # Generate contextual response
        response = giga_ai.generate_contextual_response(prompt, model_id)
        
        # Calculate token usage (approximate)
        tokens = len(response.split()) + len(prompt.split())
        
        result = {
            'success': True,
            'response': response,
            'model': model_id,
            'usage': {
                'tokens': tokens,
                'cost': round(tokens * 0.002 / 1000, 4)  # Approximate cost
            },
            'timestamp': datetime.now().isoformat()
        }
        
        print(f"✅ Generated response with {tokens} tokens")
        print(f"   Response length: {len(response)} characters")
        return jsonify(result)
    
    except Exception as e:
        print(f"❌ Error in chat endpoint: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Server error: {str(e)}'}), 500

@app.route('/api/models', methods=['GET'])
def get_models():
    """Get available AI models"""
    return jsonify({
        'models': list(giga_ai.models.keys()),
        'details': giga_ai.models
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Giga AI Backend',
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    print("🚀 Starting Giga AI Backend Server...")
    print("🌐 Server will be available at: http://localhost:5000")
    print("📡 API Endpoints:")
    print("   POST /api/chat - Generate AI responses")
    print("   GET /api/models - Get available models")
    print("   GET /api/health - Health check")
    app.run(debug=True, host='0.0.0.0', port=5000)