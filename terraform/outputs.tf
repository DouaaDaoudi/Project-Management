output "api_url" {
  value = aws_apigatewayv2_api.api.api_endpoint
}

output "frontend_url" {
  value = "https://${aws_cloudfront_distribution.frontend.domain_name}"
}

output "frontend_bucket_name" {
  value = aws_s3_bucket.frontend.bucket
}

output "mongodb_public_ip" {
  value = aws_instance.mongo.public_ip
}

output "mongodb_private_ip" {
  value = aws_instance.mongo.private_ip
}