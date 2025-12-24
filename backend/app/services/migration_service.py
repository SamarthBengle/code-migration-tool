from anthropic import Anthropic
from app.core.config import get_settings
import json
import re

settings = get_settings()

class MigrationService:
    def __init__(self):
        self.client = Anthropic(api_key=settings.anthropic_api_key)
    
    async def analyze_code(self, code: str) -> dict:
        """Analyze Java 8 code for migration opportunities"""
        
        prompt = f"""Analyze this Java 8 code and identify modernization opportunities for Java 21.

Code:
```java
{code}
```

Identify:
1. Anonymous classes that can become lambdas
2. Verbose loops that can use streams
3. Old switch statements that can use switch expressions
4. Classes that could be records
5. String concatenations that can use text blocks
6. Any deprecated APIs

Return your analysis as a JSON object with this structure:
{{
  "patterns_found": [
    {{
      "type": "anonymous_class",
      "line": 5,
      "description": "Can be converted to lambda",
      "benefit": "More concise and readable"
    }}
  ],
  "complexity_score": 1-10,
  "migration_confidence": "high/medium/low"
}}

Return ONLY valid JSON, no other text."""

        try:
            response = self.client.messages.create(
                model="claude-sonnet-4-5-20250929",
                max_tokens=4096,
                temperature=0,
                messages=[{
                    "role": "user",
                    "content": prompt
                }]
            )
            
            # Extract JSON from response
            content = response.content[0].text
            # Remove markdown code blocks if present
            content = re.sub(r'```json\s*|\s*```', '', content).strip()
            
            return json.loads(content)
            
        except Exception as e:
            print(f"Analysis error: {e}")
            return {
                "patterns_found": [],
                "complexity_score": 5,
                "migration_confidence": "low",
                "error": str(e)
            }
    
    async def migrate_code(self, code: str, analysis: dict) -> str:
        """Migrate Java 8 code to Java 21"""
        
        patterns_desc = "\n".join([
            f"- {p['type']}: {p['description']}" 
            for p in analysis.get("patterns_found", [])
        ])
        
        prompt = f"""Migrate this Java 8 code to modern Java 21.

Original Code:
```java
{code}
```

Patterns to address:
{patterns_desc if patterns_desc else "General modernization"}

Migration Rules:
1. Convert anonymous classes to lambdas where possible
2. Use Stream API for collection operations
3. Use switch expressions instead of statements
4. Use var for local variables where type is obvious
5. Use text blocks for multi-line strings
6. Use records for simple data classes
7. Add comments explaining significant changes
8. Preserve all original functionality
9. Keep the same class/method names

Return ONLY the migrated Java code, no explanations or markdown."""

        try:
            response = self.client.messages.create(
                model="claude-sonnet-4-5-20250929",
                max_tokens=8192,
                temperature=0,
                messages=[{
                    "role": "user",
                    "content": prompt
                }]
            )
            
            migrated = response.content[0].text
            # Remove markdown code blocks if present
            migrated = re.sub(r'```java\s*|\s*```', '', migrated).strip()
            
            return migrated
            
        except Exception as e:
            print(f"Migration error: {e}")
            return f"// Migration failed: {str(e)}\n\n{code}"
    
    async def generate_report(self, original: str, migrated: str, analysis: dict) -> str:
        """Generate migration report"""
        
        prompt = f"""Create a concise migration report.

Original Code:
```java
{original}
```

Migrated Code:
```java
{migrated}
```

Analysis: {json.dumps(analysis, indent=2)}

Create a report with:
1. Summary (2-3 sentences)
2. Key Changes (bullet points)
3. Benefits
4. Breaking Changes (if any)

Keep it concise and developer-friendly."""

        try:
            response = self.client.messages.create(
                model="claude-sonnet-4-5-20250929",
                max_tokens=2048,
                temperature=0,
                messages=[{
                    "role": "user",
                    "content": prompt
                }]
            )
            
            return response.content[0].text
            
        except Exception as e:
            return f"Report generation failed: {str(e)}"
    
    async def process_migration(self, code: str) -> dict:
        """Complete migration pipeline"""
        
        try:
            # Step 1: Analyze
            print("Analyzing code...")
            analysis = await self.analyze_code(code)
            
            # Step 2: Migrate
            print("Migrating code...")
            migrated = await self.migrate_code(code, analysis)
            
            # Step 3: Generate report
            print("Generating report...")
            report = await self.generate_report(code, migrated, analysis)
            
            return {
                "success": True,
                "original": code,
                "migrated": migrated,
                "analysis": analysis,
                "report": report
            }
            
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "original": code,
                "migrated": code,
                "analysis": {},
                "report": f"Migration failed: {str(e)}"
            }