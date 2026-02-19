using Microsoft.AspNetCore.Mvc;

namespace PAYMENTSERVICE.Controllers
{
    [ApiController]
    [Route("api/payment")]
    public class PaymentController : ControllerBase
    {
        [HttpPost("pay")]
        public IActionResult Pay([FromBody] PaymentRequest request)
        {
            if (request.Amount <= 0)
            {
                return BadRequest(new PaymentResponse
                {
                    Status = "FAILED"
                });
            }

            // ================= FINAL PRICE LOGIC =================
            // request.Amount = food price coming from spring boot
            double foodPrice = request.Amount;

            // 🔥 25% extra charge
            double extra = foodPrice * 0.25;

            // final amount customer pays
            double total = foodPrice + extra;

            // ================= DISTRIBUTION =================
            // homemaker gets full food price
            double homemakerAmount = foodPrice;

            // extra split
            double deliveryAmount = extra * 0.60;  // 60% of extra
            double adminAmount = extra * 0.40;     // 40% of extra

            string txn = Guid.NewGuid().ToString();

            Console.WriteLine("===== PAYMENT SUCCESS =====");
            Console.WriteLine("Food Price: " + foodPrice);
            Console.WriteLine("Extra 25%: " + extra);
            Console.WriteLine("Customer Paid: " + total);
            Console.WriteLine("Homemaker gets: " + homemakerAmount);
            Console.WriteLine("Delivery gets: " + deliveryAmount);
            Console.WriteLine("Admin gets: " + adminAmount);

            return Ok(new PaymentResponse
            {
                Status = "SUCCESS",
                TransactionId = txn,
                Amount = total,
                HomemakerAmount = homemakerAmount,
                DeliveryAmount = deliveryAmount,
                AdminAmount = adminAmount
            });
        }
    }

    public class PaymentRequest
    {
        public double Amount { get; set; }
        public string Method { get; set; }
        public long OrderId { get; set; }
    }

    public class PaymentResponse
    {
        public string Status { get; set; }
        public string TransactionId { get; set; }
        public double Amount { get; set; }

        public double HomemakerAmount { get; set; }
        public double DeliveryAmount { get; set; }
        public double AdminAmount { get; set; }
    }
}
