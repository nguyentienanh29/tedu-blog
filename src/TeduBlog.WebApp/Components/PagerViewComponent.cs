using Microsoft.AspNetCore.Mvc;
using TeduBlog.Core.Models;

namespace TeduBlog.WebApp.Components
{
    public class PagerViewComponent : ViewComponent
    {
        public Task<IViewComponentResult> InvokeAsync(PagedResultPage result)
        {
            return Task.FromResult((IViewComponentResult)View("Default", result));
        }
    }
}
