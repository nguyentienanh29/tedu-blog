using Microsoft.AspNetCore.Mvc;
using TeduBlog.Core.SeedWorks;
using TeduBlog.WebApp.Models;

namespace TeduBlog.WebApp.Controllers
{
    [Route("posts")]
    public class PostController : Controller
    {
        //repo để gọi lấy data
        private readonly ILogger<HomeController> _logger;

        private readonly IUnitOfWork _unitOfWork;

        public PostController(ILogger<HomeController> logger, IUnitOfWork unitOfWork)
        {
            _logger = logger;
            _unitOfWork = unitOfWork;
        }

        public IActionResult Index()
        {
            return View();
        }

        [Route("posts/{categorySlug}")]
        public async Task<IActionResult> ListByCategory([FromRoute] string categorySlug, [FromQuery] int page = 1)
        {
            var posts = await _unitOfWork.Posts.GetPostByCategoryPaging(categorySlug, pageIndex: page);
            var category = await _unitOfWork.PostCategories.GetBySlug(categorySlug);

            return View(new PostListByCategoryViewModel()
            {
                Category = category,
                Posts = posts
            });
        }

        [Route("tag/{tagSlug}")]
        public IActionResult ListByTag([FromRoute] string tagSlug, [FromQuery] int page = 1)
        {
            return View();
        }

        [Route("post/{slug}")]
        public IActionResult Details([FromRoute] string slug)
        {
            return View();
        }
    }
}
