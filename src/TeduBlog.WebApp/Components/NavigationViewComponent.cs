using Microsoft.AspNetCore.Mvc;
using TeduBlog.Core.SeedWorks;
using TeduBlog.WebApp.Models;

namespace TeduBlog.WebApp.Components
{
    public class NavigationViewComponent : ViewComponent
    {
        private readonly IUnitOfWork _unitOfWork;

        public NavigationViewComponent(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IViewComponentResult> InvokeAsync()
        {
            var model = await _unitOfWork.PostCategories.GetAllAsync();

            var navItems = model.Select(x => new NavigationItemViewModel
            {
                Name = x.Name,
                Slug = x.Slug,
                Children = model.Where(x => x.ParentId == x.Id).Select(x => new NavigationItemViewModel
                {
                    Name = x.Name,
                    Slug = x.Slug,
                }).ToList()
            }).ToList();

            return View(navItems);
        }
    }
}
