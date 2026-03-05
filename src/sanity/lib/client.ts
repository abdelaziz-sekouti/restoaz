import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
    projectId,
    dataset,
    apiVersion,
    // useCdn false = always fetches fresh data (good for dev and client updates)
    useCdn: false,
})
