import { generateInterviewReport, getAllInterviewReports, getInterviewReportById} from '../services/interview.api'
import {useContext, useEffect} from 'react'
import { InterviewContext } from '../interview.context'
import { useParams } from 'react-router'

export const useInterview = () =>{
    const { interviewId } = useParams();

    const context = useContext(InterviewContext)

    if(!context) {
        throw new Error("useInterview must use within interviewprovider")
    }

    const {loading, setLoading, report, setReport, reports, setReports} = context

    const generateReport = async ({jobDescription, selfDescription, resumeFile}) => {
        setLoading(true)
        try{
            const response = await generateInterviewReport({jobDescription, selfDescription, resumeFile})
            setReport(response.interviewReport)
            return response.interviewReport
        }catch(err){
            console.error("Error generating report:", err)
            throw err
        }finally{
            setLoading(false)
        }
    }

    const getReportById = async (id) =>{
        setLoading(true)
        try{
            const response = await getInterviewReportById(id || interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        }catch(err){
            console.error("Error getting report by id:", err)
        }finally{
            setLoading(false)
        }
    }

    const getReports = async () =>{
        setLoading(true)
        try{
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        }catch(err){
            console.error("Error getting reports:", err)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        if(interviewId){
            getReportById(interviewId)
        }
    }, [interviewId])

    return {
        loading, 
        setLoading, 
        report, 
        setReport, 
        reports, 
        setReports,
        generateReport,
        getReportById,
        getReports
    }
}