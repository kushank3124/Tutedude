# 📊 Sample Proctoring Report

## Session Information
- **Candidate Name**: John Doe
- **Interviewer Name**: Jane Smith
- **Start Time**: 2024-01-15 10:00:00 AM
- **End Time**: 2024-01-15 10:45:00 AM
- **Duration**: 45 minutes

## Integrity Assessment
- **Overall Score**: 78/100
- **Assessment**: Fair - Some concerns detected

## Detection Summary
- **Focus Loss Events**: 3
- **Object Detection Events**: 2
- **Multiple Faces Events**: 0
- **Absence Events**: 0
- **Total Events**: 5

## Event Timeline

### 10:05:23 - FOCUS_LOSS
**Description**: Focus lost for extended period
**Severity**: Warning
**Metadata**: {"duration": 7500, "confidence": 0.85}

### 10:12:45 - OBJECT_DETECTION
**Description**: Suspicious objects detected: cell phone
**Severity**: High
**Metadata**: {"objects": [{"class": "cell phone", "score": 0.92}], "confidence": 0.92}

### 10:18:12 - FOCUS_LOSS
**Description**: Focus lost for extended period
**Severity**: Warning
**Metadata**: {"duration": 6200, "confidence": 0.78}

### 10:25:30 - OBJECT_DETECTION
**Description**: Suspicious objects detected: book
**Severity**: High
**Metadata**: {"objects": [{"class": "book", "score": 0.88}], "confidence": 0.88}

### 10:32:15 - FOCUS_LOSS
**Description**: Focus lost for extended period
**Severity**: Warning
**Metadata**: {"duration": 5800, "confidence": 0.82}

## Detailed Analysis

### Focus Loss Analysis
- **Total Focus Loss Events**: 3
- **Average Duration**: 6.5 seconds
- **Longest Duration**: 7.5 seconds
- **Pattern**: Brief distractions, likely looking at notes

### Object Detection Analysis
- **Suspicious Objects Detected**: 2
- **Object Types**: Cell phone, Book
- **Detection Confidence**: High (0.88-0.92)
- **Recommendation**: Review for potential cheating

### Overall Assessment
The candidate showed some concerning behavior during the interview:
1. Multiple instances of looking away from the camera
2. Detection of unauthorized materials (phone and book)
3. No multiple person violations
4. No extended absence from camera

### Recommendations
1. **Review Focus Loss Events**: Investigate what caused the candidate to look away
2. **Object Violations**: Confirm if phone and book were authorized
3. **Follow-up**: Consider additional verification if needed
4. **Training**: Provide guidance on proper interview setup

## Technical Details
- **Detection Engine**: MediaPipe Face Mesh + TensorFlow.js COCO-SSD
- **Processing**: Real-time local processing
- **Data Privacy**: No video storage, local analysis only
- **Report Generated**: 2024-01-15 10:45:30 AM

## Integrity Score Breakdown
- **Starting Score**: 100
- **Focus Loss Deductions**: -6 (3 events × 2 points)
- **Object Detection Deductions**: -10 (2 events × 5 points)
- **Multiple Faces Deductions**: 0 (0 events × 10 points)
- **Absence Deductions**: 0 (0 events × 15 points)
- **Final Score**: 78/100

## Conclusion
The candidate's interview showed moderate integrity concerns with some unauthorized materials detected and multiple focus loss events. The overall score of 78/100 indicates a fair performance with room for improvement in maintaining focus and avoiding unauthorized materials.

**Recommendation**: Proceed with caution and consider additional verification steps.
