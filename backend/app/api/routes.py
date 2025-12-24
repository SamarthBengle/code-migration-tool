from fastapi import APIRouter, HTTPException, UploadFile, File, Depends, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.services.migration_service import MigrationService
from app.db.database import get_db
from app.db.models import User, Migration as MigrationModel
from app.core.auth import get_current_user
import aiofiles
import json
from datetime import datetime

router = APIRouter()
migration_service = MigrationService()

class CodeRequest(BaseModel):
    code: str

class MigrationResponse(BaseModel):
    success: bool
    original: str
    migrated: str
    analysis: dict
    report: str
    error: str | None = None
    migration_id: int | None = None

@router.post("/migrate", response_model=MigrationResponse)
async def migrate_code(
    request: CodeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Migrate Java code from version 8 to 21 and save to history
    """
    if not request.code or not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty")
    
    result = await migration_service.process_migration(request.code)
    
    # Save to database
    if result["success"]:
        migration_record = MigrationModel(
            user_id=current_user.id,
            original_code=result["original"],
            migrated_code=result["migrated"],
            analysis=json.dumps(result["analysis"]),
            report=result["report"]
        )
        db.add(migration_record)
        db.commit()
        db.refresh(migration_record)
        
        result["migration_id"] = migration_record.id
    
    return MigrationResponse(**result)

@router.post("/migrate/file", response_model=MigrationResponse)
async def migrate_file(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Migrate Java file from version 8 to 21
    """
    if not file.filename.endswith('.java'):
        raise HTTPException(status_code=400, detail="Only .java files are supported")
    
    # Read file content
    content = await file.read()
    code = content.decode('utf-8')
    
    result = await migration_service.process_migration(code)
    
    # Save to database
    if result["success"]:
        migration_record = MigrationModel(
            user_id=current_user.id,
            original_code=result["original"],
            migrated_code=result["migrated"],
            analysis=json.dumps(result["analysis"]),
            report=result["report"]
        )
        db.add(migration_record)
        db.commit()
        db.refresh(migration_record)
        
        result["migration_id"] = migration_record.id
    
    return MigrationResponse(**result)

@router.get("/history")
async def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 20,
    offset: int = 0
):
    """
    Get user's migration history
    """
    migrations = db.query(MigrationModel)\
        .filter(MigrationModel.user_id == current_user.id)\
        .order_by(MigrationModel.created_at.desc())\
        .offset(offset)\
        .limit(limit)\
        .all()
    
    history = []
    for migration in migrations:
        history.append({
            "id": migration.id,
            "original_code": migration.original_code[:200] + "..." if len(migration.original_code) > 200 else migration.original_code,
            "migrated_code": migration.migrated_code[:200] + "..." if len(migration.migrated_code) > 200 else migration.migrated_code,
            "created_at": migration.created_at.isoformat(),
            "analysis": json.loads(migration.analysis) if migration.analysis else {}
        })
    
    return {
        "total": len(history),
        "migrations": history
    }

@router.get("/history/{migration_id}")
async def get_migration_detail(
    migration_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get detailed migration by ID
    """
    migration = db.query(MigrationModel)\
        .filter(
            MigrationModel.id == migration_id,
            MigrationModel.user_id == current_user.id
        )\
        .first()
    
    if not migration:
        raise HTTPException(status_code=404, detail="Migration not found")
    
    return {
        "id": migration.id,
        "original": migration.original_code,
        "migrated": migration.migrated_code,
        "analysis": json.loads(migration.analysis) if migration.analysis else {},
        "report": migration.report,
        "created_at": migration.created_at.isoformat()
    }

@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "code-migration-api"}


@router.delete("/history/{migration_id}")
async def delete_migration(
    migration_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a migration by ID
    """
    migration = db.query(MigrationModel)\
        .filter(
            MigrationModel.id == migration_id,
            MigrationModel.user_id == current_user.id
        )\
        .first()
    
    if not migration:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Migration not found"
        )
    
    db.delete(migration)
    db.commit()
    
    return {"message": "Migration deleted successfully", "id": migration_id}