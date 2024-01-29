# React Query:

## Tips:

    queryClient.InvalidateQueries('todo')

    This line would invalidate all queries which contains the key 'todo'

    // Both of them would get invalidated.
    queryclient.useQuery(['todo'])
    queryclient.useQuery(['todos']) 