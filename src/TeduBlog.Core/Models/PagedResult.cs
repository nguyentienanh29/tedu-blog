namespace TeduBlog.Core.Models
{
    public class PagedResult<T> : PagedResultPage where T : class
    {
        public List<T> Results { get; set; }

        public PagedResult()
        {
            Results = new List<T>();
        }
    }
}
